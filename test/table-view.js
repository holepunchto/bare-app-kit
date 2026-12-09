const { test } = require('bare-tap')
const {
  CollectionView,
  CollectionViewFlowLayout,
  CollectionViewItem,
  OutlineView,
  ScrollView,
  TableColumn,
  TableView,
  TextField,
  View
} = require('..')
const { open, shown, Pointer } = require('./helpers')

test('selects a row with the pointer', async (t) => {
  const window = open(t, 300, 200)
  const pointer = new Pointer()

  t.teardown(() => pointer.destroy())

  const table = new TableView(0, 0, 300, 200)

  const fields = []

  table.dataSource = { numberOfRows: () => 5 }

  table.viewForTableColumn = (column, row) => {
    const field = new TextField()
    field.bezeled = false
    field.editable = false
    field.stringValue = `${column.identifier} ${row}`
    fields.push(field)
    return field
  }

  const column = new TableColumn('name')
  column.width = 280

  table.style = TableView.Style.Plain
  table.headerView = null
  table.rowHeight = 24
  table.intercellSpacing = { width: 0, height: 0 }
  table.addTableColumn(column)

  window.contentView.addSubview(table)

  const events = []

  table.on('selectionDidChange', () => events.push(['selectionDidChange', table.selectedRow]))
  table.on('click', () => events.push(['click', table.clickedRow]))

  const middle = (row) => (table.flipped ? row + 0.5 : table.numberOfRows - row - 0.5) * 24

  await shown(window)

  await pointer.tap(table, 100, middle(2))

  t.equal(table.selectedRow, 2, 'selected')
  t.ok(
    fields.some((field) => field.stringValue === 'name 2'),
    'a cell for each column and row'
  )

  await pointer.tap(table, 100, middle(4))

  t.equal(table.selectedRow, 4, 'selected another')
  t.equal(table.numberOfSelectedRows, 1, 'only one')
  t.deepStrictEqual(
    events,
    [
      ['selectionDidChange', 2],
      ['click', 2],
      ['selectionDidChange', 4],
      ['click', 4]
    ],
    'events'
  )
})

test('selects rows by index set', (t) => {
  const window = open(t, 300, 200)

  const table = new TableView(0, 0, 300, 200)
  table.allowsMultipleSelection = true
  table.dataSource = { numberOfRows: () => 5 }
  table.addTableColumn(new TableColumn('name'))

  window.contentView.addSubview(table)

  table.selectRowIndexes([3, 1], false)

  t.deepStrictEqual(table.selectedRowIndexes, [1, 3], 'in order')

  table.selectRowIndexes([4], true)

  t.deepStrictEqual(table.selectedRowIndexes, [1, 3, 4], 'extended')
})

test('asks the data source of an outline about each item', async (t) => {
  const window = open(t, 300, 200)

  const outline = new OutlineView(0, 0, 300, 200)

  const tree = { a: ['a1', 'a2'], b: [] }

  outline.dataSource = {
    numberOfChildrenOfItem: (item) =>
      item === null ? Object.keys(tree).length : tree[item].length,
    child: (index, item) => (item === null ? Object.keys(tree)[index] : tree[item][index]),
    isItemExpandable: (item) => item in tree
  }

  const fields = []

  outline.viewForTableColumn = (column, item) => {
    const field = new TextField()
    field.stringValue = item
    fields.push(field)
    return field
  }

  const column = new TableColumn('name')

  outline.addTableColumn(column)
  outline.outlineTableColumn = column

  window.contentView.addSubview(outline)

  await shown(window)

  t.equal(outline.numberOfRows, 2, 'the root has two children')

  outline.expandItem('a', false)

  t.equal(outline.numberOfRows, 4, 'and a has two more')
  t.equal(outline.itemAtRow(2), 'a2')
  t.equal(outline.parentForItem('a2'), 'a')

  await shown(window)
  t.deepStrictEqual(
    fields.map((field) => field.stringValue),
    ['a', 'b', 'a1', 'a2'],
    'with a view for each row'
  )
})

test('asks the data source of a collection view for its items', async (t) => {
  const window = open(t, 300, 200)

  const collection = new CollectionView(0, 0, 300, 200)

  const layout = new CollectionViewFlowLayout()
  layout.itemSize = { width: 40, height: 40 }

  collection.collectionViewLayout = layout

  const items = []

  collection.dataSource = {
    numberOfSections: () => 2,
    numberOfItemsInSection: (section) => section + 1,
    itemForRepresentedObjectAtIndexPath([section, item]) {
      const value = new CollectionViewItem()
      value.view = new View(0, 0, 40, 40)
      items.push([section, item, value])
      return value
    }
  }

  const scroll = new ScrollView(0, 0, 300, 200)

  scroll.documentView = collection

  window.contentView.addSubview(scroll)

  await shown(window)

  t.equal(collection.numberOfSections, 2)
  t.equal(collection.numberOfItemsInSection(1), 2)
  t.deepStrictEqual(
    items.map(([section, item]) => [section, item]).sort(),
    [
      [0, 0],
      [1, 0],
      [1, 1]
    ],
    'an item for each index path'
  )
  t.ok(
    collection.itemAtIndexPath([1, 1]) === items.find(([s, i]) => s === 1 && i === 1)[2],
    'and shows it'
  )
})

test('an answer of the wrong type is reported', (t) => {
  const table = new TableView(0, 0, 300, 200)

  const errors = []
  const onerror = (err) => errors.push(err)

  Bare.on('uncaughtException', onerror)
  t.teardown(() => Bare.off('uncaughtException', onerror))

  table.dataSource = { numberOfRows: () => 'five' }
  table.reloadData()

  t.equal(table.numberOfRows, 0, 'AppKit falls back to no rows')
  t.ok(
    errors.length > 0 && errors.every((err) => err instanceof TypeError),
    'a type error is reported'
  )
})
