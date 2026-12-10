const binding = require('../binding')
const { adopt } = require('./handle')
const retain = require('./retain')
const AppKitTableColumn = require('./table-column')
const AppKitTableView = require('./table-view')
const frame = require('./frame')

const ROOT = -1

module.exports = exports = class AppKitOutlineView extends AppKitTableView {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    this._backgroundColor = null
    this._gridColor = null
    this._headerView = null
    this._outlineTableColumn = null

    // Items cross as integers, so the caller can use any value for a node. Both
    // directions are cached until `reloadData()`.
    this._items = new Map()
    this._ids = new Map()
    this._nextId = 0

    return binding.outlineViewInit(x, y, width, height, this)
  }

  reloadData() {
    this._items.clear()
    this._ids.clear()
    binding.tableViewReloadData(this._tag)
    return this
  }

  get indentationPerLevel() {
    return binding.outlineViewIndentationPerLevel(this._tag)
  }

  set indentationPerLevel(indentationPerLevel) {
    binding.outlineViewIndentationPerLevel(this._tag, indentationPerLevel)
  }

  get indentationMarkerFollowsCell() {
    return binding.outlineViewIndentationMarkerFollowsCell(this._tag)
  }

  set indentationMarkerFollowsCell(indentationMarkerFollowsCell) {
    binding.outlineViewIndentationMarkerFollowsCell(this._tag, indentationMarkerFollowsCell)
  }

  get autoresizesOutlineColumn() {
    return binding.outlineViewAutoresizesOutlineColumn(this._tag)
  }

  set autoresizesOutlineColumn(autoresizesOutlineColumn) {
    binding.outlineViewAutoresizesOutlineColumn(this._tag, autoresizesOutlineColumn)
  }

  get autosaveExpandedItems() {
    return binding.outlineViewAutosaveExpandedItems(this._tag)
  }

  set autosaveExpandedItems(autosaveExpandedItems) {
    binding.outlineViewAutosaveExpandedItems(this._tag, autosaveExpandedItems)
  }

  get stronglyReferencesItems() {
    return binding.outlineViewStronglyReferencesItems(this._tag)
  }

  set stronglyReferencesItems(stronglyReferencesItems) {
    binding.outlineViewStronglyReferencesItems(this._tag, stronglyReferencesItems)
  }

  get outlineTableColumn() {
    return retain(
      this,
      '_outlineTableColumn',
      AppKitTableColumn,
      binding.outlineViewOutlineTableColumn(this._tag)
    )
  }

  set outlineTableColumn(outlineTableColumn) {
    binding.outlineViewOutlineTableColumn(this._tag, adopt(outlineTableColumn))

    this._outlineTableColumn = outlineTableColumn
  }

  expandItem(item, children) {
    binding.outlineViewExpandItem(this._tag, this._idFor(item), children)
    return this
  }

  collapseItem(item, children) {
    binding.outlineViewCollapseItem(this._tag, this._idFor(item), children)
    return this
  }

  isItemExpanded(item) {
    return binding.outlineViewIsItemExpanded(this._tag, this._idFor(item))
  }

  reloadItem(item, children) {
    binding.outlineViewReloadItem(this._tag, this._idFor(item), children)
    return this
  }

  levelForItem(item) {
    return binding.outlineViewLevelForItem(this._tag, this._idFor(item))
  }

  rowForItem(item) {
    return binding.outlineViewRowForItem(this._tag, this._idFor(item))
  }

  itemAtRow(row) {
    return this._itemFor(binding.outlineViewItemAtRow(this._tag, row))
  }

  parentForItem(item) {
    return this._itemFor(binding.outlineViewParentForItem(this._tag, this._idFor(item)))
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitOutlineView }
    }
  }

  _idFor(item) {
    if (item === null || item === undefined) return ROOT

    let id = this._ids.get(item)

    if (id === undefined) {
      id = this._nextId++

      this._ids.set(item, id)
      this._items.set(id, item)
    }

    return id
  }

  _itemFor(id) {
    return id === ROOT ? null : (this._items.get(id) ?? null)
  }

  _numberofchildrenofitem(id) {
    const dataSource = this.dataSource

    if (dataSource === null || !dataSource.numberOfChildrenOfItem) return 0

    return dataSource.numberOfChildrenOfItem(this._itemFor(id))
  }

  _child(index, id) {
    const dataSource = this.dataSource

    if (dataSource === null || !dataSource.child) return ROOT

    return this._idFor(dataSource.child(index, this._itemFor(id)))
  }

  _isitemexpandable(id) {
    const dataSource = this.dataSource

    if (dataSource === null || !dataSource.isItemExpandable) return false

    return dataSource.isItemExpandable(this._itemFor(id))
  }

  _viewfortablecolumn(column, id) {
    return super._viewfortablecolumn(column, this._itemFor(id))
  }

  _onitemdidexpand() {
    this.emit('itemDidExpand')
  }

  _onitemdidcollapse() {
    this.emit('itemDidCollapse')
  }
}

exports._events = {
  selectionDidChange: binding.OUTLINE_VIEW_EVENT_SELECTION_DID_CHANGE,
  itemDidExpand: binding.OUTLINE_VIEW_EVENT_ITEM_DID_EXPAND,
  itemDidCollapse: binding.OUTLINE_VIEW_EVENT_ITEM_DID_COLLAPSE,
  click: binding.OUTLINE_VIEW_EVENT_CLICK,
  doubleClick: binding.OUTLINE_VIEW_EVENT_DOUBLE_CLICK
}
