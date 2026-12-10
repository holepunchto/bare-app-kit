const RunLoop = require('bare-foundation/run-loop')
const ProcessInfo = require('bare-foundation/process-info')
const { Application, Event, Screen, Window } = require('..')

const { Type, Mask } = Event

exports.open = function open(t, width, height, styleMask = 0) {
  const window = new Window(0, 0, width, height, styleMask, Window.BackingStoreType.Buffered, false)

  t.teardown(() => window.close())

  window.makeKeyAndOrderFront()

  return window
}

// A window is only brought to the front on the next frame, and a click that
// arrives before then only activates it.
exports.shown = function shown(window) {
  return exports.afterAnimationFrame(window)
}

// The frame after the next one only starts once the next one, which has every
// change made before the call, has been laid out and drawn.
exports.afterAnimationFrame = function afterAnimationFrame(target = Screen.mainScreen) {
  return new Promise((resolve) => {
    let frames = 2

    tick(target, () => {
      if (--frames > 0) return false

      resolve()

      return true
    })
  })
}

// A display link is only reached weakly, so one that is still ticking is kept
// here.
const links = new Set()

// Calls `ontick` on every frame of `target`, which is a view, a window or a
// screen, until it returns true. A display link ticks before the changes made
// since the last tick are committed, so they are part of the frame that follows.
function tick(target, ontick) {
  const link = target.displayLinkWithTarget()

  links.add(link)

  link.on('tick', () => {
    if (ontick()) stop()
  })

  link.addToRunLoop(RunLoop.mainRunLoop, RunLoop.Mode.Common)

  return stop

  function stop() {
    if (links.delete(link)) link.invalidate()
  }
}

// A run loop mode of its own, so that nothing else runs while the event queue
// is read.
const Mode = 'to.holepunch.bare.app.kit.test'

// One simulated mouse. Points are in the coordinates of the view they are given
// for, and default to its middle.
exports.Pointer = class Pointer {
  constructor() {
    this._view = null
    this._window = null
    this._point = null
    this._press = 0
    this._tap = null
    this._monitor = null
  }

  async down(view, x, y) {
    if (this._window !== null) throw new Error('Pointer is already down')

    await this._reach(view)

    this._press++
    this._send(Type.LeftMouseDown, view, x, y)

    await this._frame(view)
  }

  async move(view, x, y) {
    if (this._window === null) throw new Error('Pointer is not down')

    this._send(Type.LeftMouseDragged, view, x, y)

    await this._frame(view)
  }

  async up() {
    if (this._window === null) throw new Error('Pointer is not down')

    const view = this._view

    this._release()

    await this._frame(view)
  }

  // The tap is posted to the event queue, as controls that track a press read
  // the release from there.
  async tap(view, x, y) {
    if (this._window !== null) throw new Error('Pointer is already down')

    await this._reach(view)

    this._tap = {
      window: view.window,
      point: this._convert(view, x, y),
      missed: false,
      dropping: false
    }

    if (this._monitor === null) {
      this._monitor = Event.addLocalMonitorForEventsMatchingMask(
        Mask.LeftMouseDown | Mask.LeftMouseUp,
        this._onevent.bind(this)
      )
    }

    this._post()

    for (let frames = 0; this._pending(view); frames++) {
      if (frames === 60) throw new Error('The tap was not delivered')

      await this._frame(view)
    }

    await this._frame(view)
  }

  destroy() {
    if (this._window !== null) this._release()

    this._unmonitor()
  }

  // A click on a window that is not key only makes it key, so the window is
  // made key first.
  async _reach(view) {
    for (let frames = 0; covered(view); frames++) {
      if (frames === 60) throw new Error('The view is covered')

      await this._frame(view)
    }
  }

  // A view stops getting frames once its window is hidden, so the window is
  // also checked on frames of the screen.
  _frame(view) {
    if (hidden(view)) return Promise.resolve()

    return new Promise((resolve) => {
      let frames = 2

      const stopFrames = tick(view, () => --frames === 0 && done())
      const stopWatch = tick(Screen.mainScreen, () => hidden(view) && done())

      function done() {
        stopFrames()
        stopWatch()
        resolve()

        return true
      }
    })
  }

  _release() {
    this._window.sendEvent(this._event(Type.LeftMouseUp, this._window, this._point))
    this._view = null
    this._window = null
  }

  _pending(view) {
    const window = view.window

    if (window === null || this._tap === null) return this._unmonitor()

    const event = Application.sharedApplication.nextEventMatchingMask(
      Mask.LeftMouseDown | Mask.LeftMouseUp,
      null,
      Mode,
      false
    )

    if (event !== null && event.windowNumber === window.windowNumber) return true

    if (this._tap.missed) {
      this._post()

      return true
    }

    return this._unmonitor()
  }

  _post() {
    const { window, point } = this._tap

    this._tap.missed = false
    this._press++

    Application.sharedApplication.postEvent(this._event(Type.LeftMouseUp, window, point), true)
    Application.sharedApplication.postEvent(this._event(Type.LeftMouseDown, window, point), true)
  }

  _unmonitor() {
    if (this._monitor !== null) Event.removeMonitor(this._monitor)

    this._monitor = null
    this._tap = null

    return false
  }

  _send(type, view, x, y) {
    this._view = view
    this._window = view.window
    this._point = this._convert(view, x, y)

    this._window.sendEvent(this._event(type, this._window, this._point))
  }

  _convert(view, x, y) {
    const { width, height } = view.bounds

    if (x === undefined) x = width / 2
    if (y === undefined) y = height / 2

    return view.convertPointToView(x, y, null)
  }

  _event(type, window, point) {
    return Event.mouseEventWithType(
      type,
      point.x,
      point.y,
      0,
      ProcessInfo.processInfo.systemUptime,
      window.windowNumber,
      null,
      this._press,
      1,
      1
    )
  }

  // A posted press can land somewhere else if the window moved in the meantime,
  // so it is dropped, along with its release, and posted again.
  _onevent(event) {
    const tap = this._tap

    if (tap === null || event.windowNumber !== tap.window.windowNumber) return event

    if (event.type === Type.LeftMouseUp) {
      if (!tap.dropping) return event

      tap.dropping = false

      return null
    }

    const { x, y } = event.locationInWindow

    if (Math.abs(x - tap.point.x) < 1 && Math.abs(y - tap.point.y) < 1) return event

    tap.missed = true
    tap.dropping = true

    return null
  }
}

function covered(view) {
  const window = view.window

  if (window.keyWindow || !window.canBecomeKeyWindow || !Application.sharedApplication.active) {
    return false
  }

  window.makeKeyAndOrderFront()

  return true
}

function hidden(view) {
  const window = view.window

  return window === null || !window.visible
}

// There is no `gc()` to call, so garbage is made until the target of `ref` has
// been collected, and then the finalizers that follow get a turn to run.
exports.collect = async function collect(ref) {
  for (let rounds = 0; ref.deref() !== undefined; rounds++) {
    if (rounds === 100) throw new Error('The object was not collected')

    let garbage = []
    for (let i = 0; i < 100000; i++) garbage.push({ i })
    garbage = null

    await new Promise((resolve) => setTimeout(resolve, 0))
  }

  for (let i = 0; i < 5; i++) await new Promise((resolve) => setTimeout(resolve, 0))
}

// Where an event happened, as `[x, y]` in the coordinates of `view`.
exports.at = function at(view, event) {
  const { x, y } = event.locationInWindow
  const point = view.convertPointFromView(x, y, null)

  return [point.x, point.y]
}
