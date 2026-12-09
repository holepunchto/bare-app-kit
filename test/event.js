const { test } = require('bare-tap')
const { Application, Button, Event, View } = require('..')
const { open, at } = require('./helpers')

const { TYPE } = Event

function mouse(window, type, x, y) {
  return Event.mouseEventWithType(type, x, y, 0, 0, window.windowNumber, null, 0, 1, 1)
}

test('creates a mouse event', (t) => {
  const event = Event.mouseEventWithType(TYPE.LEFT_MOUSE_DOWN, 12.5, 34, 0, 56, 78, null, 0, 2, 0.5)

  t.deepStrictEqual(
    {
      type: event.type,
      locationInWindow: event.locationInWindow,
      timestamp: event.timestamp,
      windowNumber: event.windowNumber,
      clickCount: event.clickCount,
      pressure: event.pressure
    },
    {
      type: TYPE.LEFT_MOUSE_DOWN,
      locationInWindow: { x: 12.5, y: 34 },
      timestamp: 56,
      windowNumber: 78,
      clickCount: 2,
      pressure: 0.5
    }
  )
})

test('only an event of a tracking area has one', (t) => {
  const event = Event.mouseEventWithType(TYPE.LEFT_MOUSE_DOWN, 0, 0, 0, 0, 0, null, 0, 1, 1)

  t.throws(() => event.trackingArea)
})

test('sends a mouse event to the view under it', (t) => {
  const window = open(t, 300, 200)
  const view = new View(30, 40, 50, 60)

  window.contentView.addSubview(view)

  const events = []

  view.on('mouseDown', (event) => events.push(['down', ...at(view, event)]))
  view.on('mouseUp', (event) => events.push(['up', ...at(view, event)]))

  const { x, y } = view.convertPointToView(10, 20, null)

  window.sendEvent(mouse(window, TYPE.LEFT_MOUSE_DOWN, x, y))
  window.sendEvent(mouse(window, TYPE.LEFT_MOUSE_UP, x, y))

  t.deepStrictEqual(events, [
    ['down', 10, 20],
    ['up', 10, 20]
  ])
})

test('clicks a button', (t) => {
  const window = open(t, 300, 200)
  const button = new Button()

  button.frame = { x: 30, y: 40, width: 100, height: 30 }

  window.contentView.addSubview(button)

  let clicks = 0

  button.on('click', () => clicks++)

  const { x, y } = button.convertPointToView(50, 15, null)

  // A button tracks the mouse by reading the event queue until it is released,
  // so the release has to be waiting there before the press is sent.
  Application.sharedApplication.postEvent(mouse(window, TYPE.LEFT_MOUSE_UP, x, y))
  window.sendEvent(mouse(window, TYPE.LEFT_MOUSE_DOWN, x, y))

  t.equal(clicks, 1)
})

test('peeks at the event queue', (t) => {
  const window = open(t, 300, 200)
  const { LEFT_MOUSE_UP } = Event.MASK

  // A mode of its own, so that nothing else runs while the queue is read.
  const mode = 'to.holepunch.bare.app.kit.test'

  Application.sharedApplication.postEvent(mouse(window, TYPE.LEFT_MOUSE_UP, 10, 20))

  const peeked = Application.sharedApplication.nextEventMatchingMask(
    LEFT_MOUSE_UP,
    null,
    mode,
    false
  )

  t.equal(peeked && peeked.type, TYPE.LEFT_MOUSE_UP, 'peeked')
  t.equal(peeked && peeked.windowNumber, window.windowNumber, 'for the window')

  const taken = Application.sharedApplication.nextEventMatchingMask(LEFT_MOUSE_UP, null, mode, true)

  t.equal(taken && taken.type, TYPE.LEFT_MOUSE_UP, 'taken')
  t.equal(
    Application.sharedApplication.nextEventMatchingMask(LEFT_MOUSE_UP, null, mode, false),
    null,
    'none left'
  )
})

test('monitors the events the application dispatches', async (t) => {
  const window = open(t, 300, 200)

  const seen = await new Promise((resolve) => {
    const monitor = Event.addLocalMonitorForEventsMatchingMask(
      Event.MASK.LEFT_MOUSE_UP,
      (event) => {
        Event.removeMonitor(monitor)

        resolve(event)

        return event
      }
    )

    Application.sharedApplication.postEvent(mouse(window, TYPE.LEFT_MOUSE_UP, 10, 20))
  })

  t.equal(seen.type, TYPE.LEFT_MOUSE_UP)
  t.equal(seen.windowNumber, window.windowNumber)
})

test('a monitor drops an event by returning null', async (t) => {
  const window = open(t, 300, 200)
  const view = new View(30, 40, 50, 60)

  window.contentView.addSubview(view)

  const events = []

  view.on('mouseDown', () => events.push('down'))

  const { x, y } = view.convertPointToView(10, 20, null)
  const { LEFT_MOUSE_DOWN, LEFT_MOUSE_UP } = Event.MASK

  // The release is dispatched after the press, so the press has been dropped
  // by the time the monitor sees the release.
  await new Promise((resolve) => {
    const monitor = Event.addLocalMonitorForEventsMatchingMask(
      LEFT_MOUSE_DOWN | LEFT_MOUSE_UP,
      (event) => {
        if (event.type === TYPE.LEFT_MOUSE_DOWN) return null

        Event.removeMonitor(monitor)

        resolve()

        return event
      }
    )

    Application.sharedApplication.postEvent(mouse(window, TYPE.LEFT_MOUSE_DOWN, x, y))
    Application.sharedApplication.postEvent(mouse(window, TYPE.LEFT_MOUSE_UP, x, y))
  })

  t.deepStrictEqual(events, [])
})
