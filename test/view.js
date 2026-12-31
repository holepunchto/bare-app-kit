const { test } = require('bare-tap')
const { Button, Event, View, Window } = require('..')
const { open, at, Pointer } = require('./helpers')

test('sets the frame and bounds', (t) => {
  const view = new View(10, 20, 30, 40)

  t.deepStrictEqual(view.frame, { x: 10, y: 20, width: 30, height: 40 }, 'initial frame')
  t.deepStrictEqual(view.bounds, { x: 0, y: 0, width: 30, height: 40 }, 'initial bounds')

  view.frame = { x: 1, y: 2, width: 3, height: 4 }

  t.deepStrictEqual(view.frame, { x: 1, y: 2, width: 3, height: 4 }, 'frame')

  view.bounds = { x: 5, y: 6, width: 3, height: 4 }

  t.deepStrictEqual(view.bounds, { x: 5, y: 6, width: 3, height: 4 }, 'bounds')
  t.deepStrictEqual(view.frame, { x: 1, y: 2, width: 3, height: 4 }, 'frame unchanged')
})

test('builds a hierarchy', (t) => {
  const parent = new View()
  const a = new View()
  const b = new View()

  t.equal(a.superview, null, 'no superview')
  t.deepStrictEqual(parent.subviews, [], 'no subviews')

  parent.addSubview(a)
  parent.addSubview(b)

  t.ok(a.superview === parent, 'same superview wrapper')
  t.equal(parent.subviews.length, 2, 'two subviews')
  t.ok(parent.subviews[0] === a, 'first subview')
  t.ok(parent.subviews[1] === b, 'second subview')

  a.removeFromSuperview()

  t.equal(a.superview, null, 'removed')
  t.equal(parent.subviews.length, 1, 'one subview')
  t.ok(parent.subviews[0] === b, 'remaining subview')
})

test('orders subviews', (t) => {
  const parent = new View()
  const a = new View()
  const b = new View()
  const c = new View()

  parent.addSubview(a)
  parent.addSubview(b, Window.OrderingMode.Below, a)
  parent.addSubview(c, Window.OrderingMode.Above, b)

  const subviews = parent.subviews

  t.ok(subviews[0] === b, 'below')
  t.ok(subviews[1] === c, 'above the one below')
  t.ok(subviews[2] === a, 'top')
})

test('replaces the subviews', (t) => {
  const parent = new View()
  const other = new View()
  const a = new View()
  const b = new View()

  parent.addSubview(a)
  other.addSubview(b)

  parent.subviews = [b]

  t.equal(a.superview, null, 'removed')
  t.ok(b.superview === parent, 'moved')
  t.deepStrictEqual(other.subviews, [], 'taken from its superview')
})

test('moves a view to another superview', (t) => {
  const first = new View()
  const second = new View()
  const view = new View()

  first.addSubview(view)
  second.addSubview(view)

  t.ok(view.superview === second, 'new superview')
  t.deepStrictEqual(first.subviews, [], 'left the old superview')
  t.equal(second.subviews.length, 1, 'joined the new superview')
})

test('reports hidden ancestors', (t) => {
  const parent = new View()
  const child = new View()

  parent.addSubview(child)

  t.equal(child.hiddenOrHasHiddenAncestor, false, 'visible')

  parent.hidden = true

  t.equal(child.hidden, false, 'not hidden itself')
  t.equal(child.hiddenOrHasHiddenAncestor, true, 'hidden ancestor')
})

test('converts points between views', (t) => {
  const parent = new View(0, 0, 200, 200)
  const child = new View(30, 40, 50, 50)

  parent.addSubview(child)

  t.deepStrictEqual(child.convertPointToView(5, 5, parent), { x: 35, y: 45 }, 'to the parent')
  t.deepStrictEqual(child.convertPointFromView(35, 45, parent), { x: 5, y: 5 }, 'from the parent')
})

test('converts points in a flipped view', (t) => {
  class Flipped extends View {
    get flipped() {
      return true
    }
  }

  const parent = new View(0, 0, 200, 200)
  const child = new Flipped(30, 40, 50, 50)

  parent.addSubview(child)

  t.deepStrictEqual(child.convertPointToView(5, 5, parent), { x: 35, y: 85 })
})

test('a view that is set flipped measures as one that answers so', (t) => {
  const parent = new View(0, 0, 200, 200)
  const child = new View(30, 40, 50, 50)

  t.equal(child.flipped, false)

  child.flipped = true
  parent.addSubview(child)

  t.equal(child.flipped, true)
  t.deepStrictEqual(child.convertPointToView(5, 5, parent), { x: 35, y: 85 })

  child.flipped = false

  t.deepStrictEqual(child.convertPointToView(5, 5, parent), { x: 35, y: 45 })
})

test('an override of `flipped` is asked, and may ask for what was set', (t) => {
  let asked = 0

  class Overriding extends View {
    get flipped() {
      asked++

      return super.flipped === false
    }
  }

  const parent = new View(0, 0, 200, 200)
  const child = new Overriding(30, 40, 50, 50)

  parent.addSubview(child)
  asked = 0

  t.deepStrictEqual(child.convertPointToView(5, 5, parent), { x: 35, y: 85 })
  t.ok(asked > 0, 'in JavaScript')
})

test('only a plain view can be set flipped', (t) => {
  const button = new Button()

  t.throws(() => (button.flipped = true), /plain 'View'/)
  t.throws(() => (new View().flipped = 1), TypeError)
})

test('a view with subviews cannot be set flipped', (t) => {
  const parent = new View(0, 0, 200, 200)

  parent.addSubview(new View(30, 40, 50, 50))

  t.throws(() => (parent.flipped = true), /with subviews/)
  t.equal(parent.flipped, false)
})

test('a subclass cannot override the setter of `flipped` alone', (t) => {
  class Setting extends View {
    set flipped(flipped) {
      super.flipped = flipped
    }
  }

  t.throws(() => new Setting(30, 40, 50, 50), /without its getter/)
})

test('hit tests the wrapper of a subview', (t) => {
  const window = open(t, 300, 200)
  const content = window.contentView

  const button = new Button()

  button.frame = { x: 10, y: 10, width: 100, height: 30 }

  content.addSubview(button)

  t.ok(content.hitTest(50, 20) === button, 'the button')
  t.ok(content.hitTest(200, 150) === content, 'the content view')
})

test('a view that overrides hit testing takes clicks and hit tests alike', (t) => {
  class Overlay extends View {
    hitTest(x, y) {
      return null
    }
  }

  const window = open(t, 300, 200)
  const content = window.contentView
  const below = new View(0, 0, 300, 100)
  const overlay = new Overlay(0, 0, 300, 100)

  content.addSubview(below)
  content.addSubview(overlay)

  const clicked = []

  below.on('mouseDown', () => clicked.push('below'))
  overlay.on('mouseDown', () => clicked.push('overlay'))

  const { x, y } = below.convertPointToView(50, 50, null)

  window.sendEvent(
    Event.mouseEventWithType(
      Event.Type.LeftMouseDown,
      x,
      y,
      0,
      0,
      window.windowNumber,
      null,
      0,
      1,
      1
    )
  )

  t.deepStrictEqual(clicked, ['below'], 'a click goes through')
  t.ok(content.hitTest(x, y) === below, 'and so does a hit test')
})

test('an override reaches the hit test of AppKit through super', (t) => {
  let calls = 0

  class Counted extends View {
    hitTest(x, y) {
      calls++

      return super.hitTest(x, y)
    }
  }

  const parent = new View(0, 0, 200, 200)
  const child = new Counted(10, 10, 50, 50)

  parent.addSubview(child)

  t.ok(parent.hitTest(20, 20) === child)
  t.equal(calls, 1, 'once')
})

test('only a plain view can override', (t) => {
  class Untargetable extends Button {
    hitTest() {
      return null
    }
  }

  t.throws(() => new Untargetable(), TypeError)
})

test('knows its window', (t) => {
  const window = open(t, 300, 200)

  const view = new View()

  t.equal(view.window, null, 'no window')

  window.contentView.addSubview(view)

  t.ok(view.window === window, 'the window')
})

test('sets the tool tip and alpha', (t) => {
  const view = new View()

  t.equal(view.toolTip, null, 'no tool tip')

  view.toolTip = 'Hello'

  t.equal(view.toolTip, 'Hello', 'tool tip')

  view.toolTip = null

  t.equal(view.toolTip, null, 'tool tip cleared')

  view.alphaValue = 0.5

  t.equal(view.alphaValue, 0.5, 'alpha')
})

test('drags across a view with the pointer', async (t) => {
  const window = open(t, 300, 200)
  const pointer = new Pointer()

  t.teardown(() => pointer.destroy())

  const view = new View(30, 40, 100, 80)

  window.contentView.addSubview(view)

  const events = []

  view.on('mouseDown', (event) => events.push(['down', ...at(view, event)]))
  view.on('mouseDragged', (event) => events.push(['drag', ...at(view, event)]))
  view.on('mouseUp', (event) => events.push(['up', ...at(view, event)]))

  await pointer.down(view, 10, 10)
  await pointer.move(view, 50, 40)
  await pointer.move(view, 90, 70)
  await pointer.up()

  t.deepStrictEqual(events, [
    ['down', 10, 10],
    ['drag', 50, 40],
    ['drag', 90, 70],
    ['up', 90, 70]
  ])
})
