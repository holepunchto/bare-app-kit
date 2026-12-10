const binding = require('../binding')
const { adopt } = require('./handle')
const retain = require('./retain')
const wrap = require('./wrap')
const AppKitColor = require('./color')
const AppKitTableColumn = require('./table-column')
const AppKitView = require('./view')
const frame = require('./frame')

module.exports = exports = class AppKitTableView extends AppKitView {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    this._backgroundColor = null
    this._gridColor = null
    this._headerView = null

    return binding.tableViewInit(x, y, width, height, this)
  }

  // Only JavaScript keeps the data source and delegate answers, so the table
  // asks its wrapper for them.
  get dataSource() {
    return this._dataSource ?? null
  }

  // AppKit reloads a table whose data source changes.
  set dataSource(dataSource) {
    this._dataSource = dataSource

    this.reloadData()
  }

  get viewForTableColumn() {
    return this._viewForTableColumn ?? null
  }

  set viewForTableColumn(answer) {
    this._viewForTableColumn = answer
  }

  get numberOfRows() {
    return binding.tableViewNumberOfRows(this._tag)
  }

  get tableColumns() {
    return binding.tableViewColumns(this._tag).map((tag) => wrap(AppKitTableColumn, tag))
  }

  addTableColumn(column) {
    binding.tableViewAddTableColumn(this._tag, adopt(column))
    this._retained.add(column)
    return this
  }

  removeTableColumn(column) {
    binding.tableViewRemoveTableColumn(this._tag, adopt(column))
    this._retained.delete(column)
    return this
  }

  reloadData() {
    binding.tableViewReloadData(this._tag)
    return this
  }

  get rowHeight() {
    return binding.tableViewRowHeight(this._tag)
  }

  set rowHeight(rowHeight) {
    binding.tableViewRowHeight(this._tag, rowHeight)
  }

  get intercellSpacing() {
    return binding.tableViewIntercellSpacing(this._tag)
  }

  set intercellSpacing(intercellSpacing) {
    const { width, height } = intercellSpacing

    binding.tableViewIntercellSpacing(this._tag, width, height)
  }

  get usesAlternatingRowBackgroundColors() {
    return binding.tableViewUsesAlternatingRowBackgroundColors(this._tag)
  }

  set usesAlternatingRowBackgroundColors(usesAlternatingRowBackgroundColors) {
    binding.tableViewUsesAlternatingRowBackgroundColors(
      this._tag,
      usesAlternatingRowBackgroundColors
    )
  }

  get usesAutomaticRowHeights() {
    return binding.tableViewUsesAutomaticRowHeights(this._tag)
  }

  set usesAutomaticRowHeights(usesAutomaticRowHeights) {
    binding.tableViewUsesAutomaticRowHeights(this._tag, usesAutomaticRowHeights)
  }

  get allowsMultipleSelection() {
    return binding.tableViewAllowsMultipleSelection(this._tag)
  }

  set allowsMultipleSelection(allowsMultipleSelection) {
    binding.tableViewAllowsMultipleSelection(this._tag, allowsMultipleSelection)
  }

  get allowsEmptySelection() {
    return binding.tableViewAllowsEmptySelection(this._tag)
  }

  set allowsEmptySelection(allowsEmptySelection) {
    binding.tableViewAllowsEmptySelection(this._tag, allowsEmptySelection)
  }

  get allowsColumnReordering() {
    return binding.tableViewAllowsColumnReordering(this._tag)
  }

  set allowsColumnReordering(allowsColumnReordering) {
    binding.tableViewAllowsColumnReordering(this._tag, allowsColumnReordering)
  }

  get allowsColumnResizing() {
    return binding.tableViewAllowsColumnResizing(this._tag)
  }

  set allowsColumnResizing(allowsColumnResizing) {
    binding.tableViewAllowsColumnResizing(this._tag, allowsColumnResizing)
  }

  get allowsColumnSelection() {
    return binding.tableViewAllowsColumnSelection(this._tag)
  }

  set allowsColumnSelection(allowsColumnSelection) {
    binding.tableViewAllowsColumnSelection(this._tag, allowsColumnSelection)
  }

  get style() {
    return binding.tableViewStyle(this._tag)
  }

  set style(style) {
    binding.tableViewStyle(this._tag, style)
  }

  get gridStyleMask() {
    return binding.tableViewGridStyleMask(this._tag)
  }

  set gridStyleMask(gridStyleMask) {
    binding.tableViewGridStyleMask(this._tag, gridStyleMask)
  }

  get rowSizeStyle() {
    return binding.tableViewRowSizeStyle(this._tag)
  }

  set rowSizeStyle(rowSizeStyle) {
    binding.tableViewRowSizeStyle(this._tag, rowSizeStyle)
  }

  get columnAutoresizingStyle() {
    return binding.tableViewColumnAutoresizingStyle(this._tag)
  }

  set columnAutoresizingStyle(columnAutoresizingStyle) {
    binding.tableViewColumnAutoresizingStyle(this._tag, columnAutoresizingStyle)
  }

  get backgroundColor() {
    return retain(
      this,
      '_backgroundColor',
      AppKitColor,
      binding.tableViewBackgroundColor(this._tag)
    )
  }

  set backgroundColor(backgroundColor) {
    binding.tableViewBackgroundColor(this._tag, adopt(backgroundColor))

    this._backgroundColor = backgroundColor
  }

  get gridColor() {
    return retain(this, '_gridColor', AppKitColor, binding.tableViewGridColor(this._tag))
  }

  set gridColor(gridColor) {
    binding.tableViewGridColor(this._tag, adopt(gridColor))

    this._gridColor = gridColor
  }

  get headerView() {
    return retain(this, '_headerView', AppKitView, binding.tableViewHeaderView(this._tag))
  }

  set headerView(headerView) {
    binding.tableViewHeaderView(this._tag, adopt(headerView))

    this._headerView = headerView
  }

  get numberOfColumns() {
    return binding.tableViewNumberOfColumns(this._tag)
  }

  get selectedRow() {
    return binding.tableViewSelectedRow(this._tag)
  }

  get selectedColumn() {
    return binding.tableViewSelectedColumn(this._tag)
  }

  get clickedRow() {
    return binding.tableViewClickedRow(this._tag)
  }

  get clickedColumn() {
    return binding.tableViewClickedColumn(this._tag)
  }

  get numberOfSelectedRows() {
    return binding.tableViewNumberOfSelectedRows(this._tag)
  }

  moveColumn(column, index) {
    binding.tableViewMoveColumn(this._tag, column, index)
    return this
  }

  get selectedRowIndexes() {
    return binding.tableViewSelectedRowIndexes(this._tag)
  }

  selectRowIndexes(indexes, byExtendingSelection) {
    binding.tableViewSelectRowIndexes(this._tag, indexes, byExtendingSelection)
    return this
  }

  deselectRow(row) {
    binding.tableViewDeselectRow(this._tag, row)
    return this
  }

  deselectAll() {
    binding.tableViewDeselectAll(this._tag)
    return this
  }

  selectAll() {
    binding.tableViewSelectAll(this._tag)
    return this
  }

  isRowSelected(row) {
    return binding.tableViewIsRowSelected(this._tag, row)
  }

  scrollRowToVisible(row) {
    binding.tableViewScrollRowToVisible(this._tag, row)
    return this
  }

  reloadDataForRowIndexes(rowIndexes, columnIndexes) {
    binding.tableViewReloadDataForRowIndexes(this._tag, rowIndexes, columnIndexes)
    return this
  }

  sizeToFit() {
    binding.tableViewSizeToFit(this._tag)
    return this
  }

  sizeLastColumnToFit() {
    binding.tableViewSizeLastColumnToFit(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTableView }
    }
  }

  _numberofrows() {
    const dataSource = this.dataSource

    return dataSource !== null && dataSource.numberOfRows ? dataSource.numberOfRows() : 0
  }

  _viewfortablecolumn(column, row) {
    const view =
      this.viewForTableColumn === null
        ? null
        : this.viewForTableColumn(wrap(AppKitTableColumn, column), row)

    return view === null ? null : adopt(view)
  }

  _onselectionchange() {
    this.emit('selectionDidChange')
  }

  _onclick() {
    this.emit('click')
  }

  _ondoubleclick() {
    this.emit('doubleClick')
  }
}

exports.Style = {
  Automatic: binding.TABLE_VIEW_STYLE_AUTOMATIC,
  FullWidth: binding.TABLE_VIEW_STYLE_FULL_WIDTH,
  Inset: binding.TABLE_VIEW_STYLE_INSET,
  SourceList: binding.TABLE_VIEW_STYLE_SOURCE_LIST,
  Plain: binding.TABLE_VIEW_STYLE_PLAIN
}

exports.GridLineStyle = {
  GridNone: binding.TABLE_VIEW_GRID_NONE,
  SolidVerticalGridLineMask: binding.TABLE_VIEW_GRID_SOLID_VERTICAL,
  SolidHorizontalGridLineMask: binding.TABLE_VIEW_GRID_SOLID_HORIZONTAL,
  DashedHorizontalGridLineMask: binding.TABLE_VIEW_GRID_DASHED_HORIZONTAL
}

exports.RowSizeStyle = {
  Default: binding.TABLE_VIEW_ROW_SIZE_STYLE_DEFAULT,
  Custom: binding.TABLE_VIEW_ROW_SIZE_STYLE_CUSTOM,
  Small: binding.TABLE_VIEW_ROW_SIZE_STYLE_SMALL,
  Medium: binding.TABLE_VIEW_ROW_SIZE_STYLE_MEDIUM,
  Large: binding.TABLE_VIEW_ROW_SIZE_STYLE_LARGE
}

exports.ColumnAutoresizingStyle = {
  NoColumnAutoresizing: binding.TABLE_VIEW_COLUMN_AUTORESIZING_NONE,
  UniformColumnAutoresizingStyle: binding.TABLE_VIEW_COLUMN_AUTORESIZING_UNIFORM,
  SequentialColumnAutoresizingStyle: binding.TABLE_VIEW_COLUMN_AUTORESIZING_SEQUENTIAL,
  ReverseSequentialColumnAutoresizingStyle:
    binding.TABLE_VIEW_COLUMN_AUTORESIZING_REVERSE_SEQUENTIAL,
  LastColumnOnlyAutoresizingStyle: binding.TABLE_VIEW_COLUMN_AUTORESIZING_LAST_COLUMN_ONLY,
  FirstColumnOnlyAutoresizingStyle: binding.TABLE_VIEW_COLUMN_AUTORESIZING_FIRST_COLUMN_ONLY
}

exports._events = {
  selectionDidChange: binding.TABLE_VIEW_EVENT_SELECTION_DID_CHANGE,
  click: binding.TABLE_VIEW_EVENT_CLICK,
  doubleClick: binding.TABLE_VIEW_EVENT_DOUBLE_CLICK
}
