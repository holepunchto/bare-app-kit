const { test } = require('bare-tap')
const { Toolbar, ToolbarItem, View, Window } = require('..')
const { open, afterAnimationFrame } = require('./helpers')

const { StyleMask } = Window

test('orders in and out', (t) => {
  const window = new Window(0, 0, 300, 200, 0, Window.BackingStoreType.Buffered, false)
  t.teardown(() => window.close())

  t.equal(window.visible, false, 'not before')

  window.makeKeyAndOrderFront()

  t.equal(window.visible, true, 'ordered in')

  window.orderOut()

  t.equal(window.visible, false, 'ordered out')
})

test('sizes the content view', (t) => {
  const window = open(t, 300, 200, StyleMask.Titled | StyleMask.Closable | StyleMask.Resizable)

  t.equal(window.styleMask, StyleMask.Titled | StyleMask.Closable | StyleMask.Resizable)

  const { width, height } = window.contentView.frame

  t.deepStrictEqual({ width, height }, { width: 300, height: 200 }, 'content size')
  t.ok(window.frame.height > 200, 'frame includes the title bar')
})

test('keeps the content view wrapper', (t) => {
  const window = open(t, 300, 200)

  t.ok(window.contentView === window.contentView, 'same default wrapper')

  const view = new View()

  window.contentView = view

  t.ok(window.contentView === view, 'same assigned wrapper')
  t.ok(view.window === window, 'view knows its window')
})

test('sets the title', (t) => {
  const window = open(t, 300, 200, StyleMask.Titled)

  window.title = 'Hello'

  t.equal(window.title, 'Hello', 'title')

  window.subtitle = 'World'

  t.equal(window.subtitle, 'World', 'subtitle')
})

test('emits when resized', (t) => {
  const window = open(t, 300, 200)

  let resized = 0

  window.on('didResize', () => resized++)
  window.setContentSize(400, 300)

  t.equal(resized, 1, 'once')
  t.deepStrictEqual(
    { width: window.frame.width, height: window.frame.height },
    { width: 400, height: 300 },
    'new size'
  )
})

test('emits to a listener added after removing every listener', (t) => {
  const window = open(t, 300, 200)

  let resized = 0

  window.removeAllListeners()
  window.on('didResize', () => resized++)
  window.setContentSize(400, 300)

  t.equal(resized, 1)
})

test('emits when moved', (t) => {
  const window = open(t, 300, 200)

  let moved = 0

  window.on('didMove', () => moved++)
  window.setFrameOrigin(window.frame.x + 10, window.frame.y + 10)

  t.equal(moved, 1)
})

test('emits when closing', (t) => {
  const window = new Window(0, 0, 300, 200, 0, Window.BackingStoreType.Buffered, false)

  window.makeKeyAndOrderFront()

  let closing = 0

  window.on('willClose', () => closing++)
  window.close()

  t.equal(closing, 1, 'once')
  t.equal(window.visible, false, 'not visible')
})

test('limits the content size', (t) => {
  const window = open(t, 300, 200, StyleMask.Titled | StyleMask.Resizable)

  window.contentMinSize = { width: 200, height: 100 }
  window.contentMaxSize = { width: 500, height: 400 }

  t.deepStrictEqual(window.contentMinSize, { width: 200, height: 100 }, 'min')
  t.deepStrictEqual(window.contentMaxSize, { width: 500, height: 400 }, 'max')
})

test('holds child windows', (t) => {
  const parent = open(t, 300, 200)
  const child = open(t, 100, 100)

  parent.addChildWindow(child, Window.OrderingMode.Above)

  t.equal(parent.childWindows.length, 1, 'one child')
  t.ok(parent.childWindows[0] === child, 'the child')
  t.ok(child.parentWindow === parent, 'the parent')

  parent.removeChildWindow(child)

  t.deepStrictEqual(parent.childWindows, [], 'no children')
  t.equal(child.parentWindow, null, 'no parent')
})

test('a timer set from a display link callback fires on time', async (t) => {
  // The frame resolves from a display link, outside the loop of the runtime.
  await afterAnimationFrame()

  const start = Date.now()

  await new Promise((resolve) => setTimeout(resolve, 100))

  t.ok(Date.now() - start < 1000, `fired after ${Date.now() - start} ms`)
})

test('a toolbar is built from its answers', (t) => {
  const window = open(t, 300, 200, StyleMask.Titled | StyleMask.Closable)

  const toolbar = new Toolbar('test')

  const asked = []
  const items = new Map()

  toolbar.allowedItemIdentifiers = () => ['a', 'b', 'c']
  toolbar.defaultItemIdentifiers = () => ['a', 'b']
  toolbar.itemForItemIdentifier = (identifier, willBeInserted) => {
    asked.push([identifier, willBeInserted])

    const item = new ToolbarItem(identifier)
    item.label = identifier
    items.set(identifier, item)
    return item
  }

  window.toolbar = toolbar

  t.deepStrictEqual(
    toolbar.items.map((item) => item.itemIdentifier),
    ['a', 'b'],
    'with the default items'
  )
  t.deepStrictEqual(asked, [
    ['a', true],
    ['b', true]
  ])
  t.ok(toolbar.items[0] === items.get('a'), 'which are the items it was given')
})
