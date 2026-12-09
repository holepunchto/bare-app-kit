const binding = require('../binding')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')
const { WRAP } = wrap
const AppKitGridCell = require('./grid-cell')

module.exports = exports = class AppKitGridRow {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  get numberOfCells() {
    return binding.gridRowNumberOfCells(this._tag)
  }

  get height() {
    return binding.gridRowHeight(this._tag)
  }

  set height(height) {
    binding.gridRowHeight(this._tag, height)
  }

  get topPadding() {
    return binding.gridRowTopPadding(this._tag)
  }

  set topPadding(topPadding) {
    binding.gridRowTopPadding(this._tag, topPadding)
  }

  get bottomPadding() {
    return binding.gridRowBottomPadding(this._tag)
  }

  set bottomPadding(bottomPadding) {
    binding.gridRowBottomPadding(this._tag, bottomPadding)
  }

  get yPlacement() {
    return binding.gridRowYPlacement(this._tag)
  }

  set yPlacement(yPlacement) {
    binding.gridRowYPlacement(this._tag, yPlacement)
  }

  get rowAlignment() {
    return binding.gridRowRowAlignment(this._tag)
  }

  set rowAlignment(rowAlignment) {
    binding.gridRowRowAlignment(this._tag, rowAlignment)
  }

  get hidden() {
    return binding.gridRowHidden(this._tag)
  }

  set hidden(hidden) {
    binding.gridRowHidden(this._tag, hidden)
  }

  cellAtIndex(index) {
    return wrap(AppKitGridCell, binding.gridRowCellAtIndex(this._tag, index))
  }

  mergeCellsInRange(location, length) {
    binding.gridRowMergeCells(this._tag, location, length)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitGridRow }
    }
  }
}

exports.ALIGNMENT = {
  INHERITED: binding.GRID_ROW_ALIGNMENT_INHERITED,
  NONE: binding.GRID_ROW_ALIGNMENT_NONE,
  FIRST_BASELINE: binding.GRID_ROW_ALIGNMENT_FIRST_BASELINE,
  LAST_BASELINE: binding.GRID_ROW_ALIGNMENT_LAST_BASELINE
}
