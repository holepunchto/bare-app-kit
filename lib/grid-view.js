const binding = require('../binding')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const AppKitGridCell = require('./grid-cell')
const AppKitGridColumn = require('./grid-column')
const AppKitGridRow = require('./grid-row')
const AppKitView = require('./view')
const frame = require('./frame')

module.exports = exports = class AppKitGridView extends AppKitView {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.gridViewInit(x, y, width, height)
  }

  get numberOfRows() {
    return binding.gridViewNumberOfRows(this._tag)
  }

  get numberOfColumns() {
    return binding.gridViewNumberOfColumns(this._tag)
  }

  get rowSpacing() {
    return binding.gridViewRowSpacing(this._tag)
  }

  set rowSpacing(rowSpacing) {
    binding.gridViewRowSpacing(this._tag, rowSpacing)
  }

  get columnSpacing() {
    return binding.gridViewColumnSpacing(this._tag)
  }

  set columnSpacing(columnSpacing) {
    binding.gridViewColumnSpacing(this._tag, columnSpacing)
  }

  get xPlacement() {
    return binding.gridViewXPlacement(this._tag)
  }

  set xPlacement(xPlacement) {
    binding.gridViewXPlacement(this._tag, xPlacement)
  }

  get yPlacement() {
    return binding.gridViewYPlacement(this._tag)
  }

  set yPlacement(yPlacement) {
    binding.gridViewYPlacement(this._tag, yPlacement)
  }

  get rowAlignment() {
    return binding.gridViewRowAlignment(this._tag)
  }

  set rowAlignment(rowAlignment) {
    binding.gridViewRowAlignment(this._tag, rowAlignment)
  }

  addRowWithViews(views) {
    return wrap(
      AppKitGridRow,
      binding.gridViewAddRow(
        this._tag,
        views.map((object) => adopt(object))
      )
    )
  }

  insertRowAtIndex(index, views) {
    return wrap(
      AppKitGridRow,
      binding.gridViewInsertRow(
        this._tag,
        index,
        views.map((object) => adopt(object))
      )
    )
  }

  removeRowAtIndex(index) {
    binding.gridViewRemoveRow(this._tag, index)
    return this
  }

  addColumnWithViews(views) {
    return wrap(
      AppKitGridColumn,
      binding.gridViewAddColumn(
        this._tag,
        views.map((object) => adopt(object))
      )
    )
  }

  insertColumnAtIndex(index, views) {
    return wrap(
      AppKitGridColumn,
      binding.gridViewInsertColumn(
        this._tag,
        index,
        views.map((object) => adopt(object))
      )
    )
  }

  removeColumnAtIndex(index) {
    binding.gridViewRemoveColumn(this._tag, index)
    return this
  }

  rowAtIndex(index) {
    return wrap(AppKitGridRow, binding.gridViewRowAtIndex(this._tag, index))
  }

  columnAtIndex(index) {
    return wrap(AppKitGridColumn, binding.gridViewColumnAtIndex(this._tag, index))
  }

  cellAtColumnIndex(column, row) {
    return wrap(AppKitGridCell, binding.gridViewCellAt(this._tag, column, row))
  }

  mergeCellsInHorizontalRange(column, columns, row, rows) {
    binding.gridViewMergeCells(this._tag, column, columns, row, rows)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitGridView }
    }
  }
}
