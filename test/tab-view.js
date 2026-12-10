const { test } = require('bare-tap')
const { TabView, TabViewItem, View } = require('..')
const { open, shown, Pointer } = require('./helpers')

function tabs(t, ...labels) {
  const window = open(t, 300, 200)

  const tabView = new TabView(0, 0, 300, 200)

  const items = labels.map((label) => {
    const item = new TabViewItem()
    item.label = label
    item.view = new View()
    tabView.addTabViewItem(item)
    return item
  })

  window.contentView = tabView

  return { tabView, items }
}

test('adds and removes items', (t) => {
  const { tabView, items } = tabs(t, 'A', 'B')

  const inserted = new TabViewItem()
  inserted.label = 'C'

  tabView.insertTabViewItem(inserted, 1)

  t.equal(tabView.numberOfTabViewItems, 3, 'count')
  t.deepStrictEqual(
    tabView.tabViewItems.map((item) => item.label),
    ['A', 'C', 'B'],
    'in order'
  )
  t.equal(tabView.indexOfTabViewItem(items[1]), 2, 'index')

  tabView.removeTabViewItem(items[0])

  t.equal(tabView.indexOfTabViewItem(items[0]), -1, 'removed')
  t.equal(tabView.numberOfTabViewItems, 2, 'count after removing')
})

test('selects an item', (t) => {
  const { tabView, items } = tabs(t, 'A', 'B')

  t.ok(tabView.selectedTabViewItem === items[0], 'first by default')

  const selected = []

  tabView.on('didSelectTabViewItem', (item) => selected.push(item))
  tabView.selectTabViewItemAtIndex(1)

  t.equal(selected.length, 1, 'emits')
  t.ok(selected[0] === items[1], 'with the item')
  t.ok(tabView.selectedTabViewItem === items[1], 'selected item')
  t.ok(items[1].view.window !== null, 'shows its view')
  t.equal(items[0].view.window, null, 'hides the other view')
})

test('selects a tab with the pointer', async (t) => {
  // Equal labels keep the middle tab in the middle of the tab strip.
  const { tabView, items } = tabs(t, 'One', 'Two', 'Six')
  const pointer = new Pointer()

  t.teardown(() => pointer.destroy())

  let selected = 0

  tabView.on('didSelectTabViewItem', () => selected++)

  const content = tabView.contentRect
  const top = tabView.flipped
    ? content.y / 2
    : (content.y + content.height + tabView.bounds.height) / 2

  await shown(tabView.window)

  await pointer.tap(tabView, tabView.bounds.width / 2, top)

  t.equal(selected, 1, 'emits')
  t.ok(tabView.selectedTabViewItem === items[1], 'selected the middle tab')
  t.ok(items[1].view.window !== null, 'shows its view')
})
