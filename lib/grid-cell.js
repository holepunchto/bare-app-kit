const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const retain = require('./retain')
const AppKitView = require('./view')

module.exports = exports = class AppKitGridCell {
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

  get contentView() {
    return retain(this, '_contentView', AppKitView, binding.gridCellContentView(this._tag))
  }

  set contentView(contentView) {
    binding.gridCellContentView(this._tag, adopt(contentView))

    this._contentView = contentView
  }

  get xPlacement() {
    return binding.gridCellXPlacement(this._tag)
  }

  set xPlacement(xPlacement) {
    binding.gridCellXPlacement(this._tag, xPlacement)
  }

  get yPlacement() {
    return binding.gridCellYPlacement(this._tag)
  }

  set yPlacement(yPlacement) {
    binding.gridCellYPlacement(this._tag, yPlacement)
  }

  get rowAlignment() {
    return binding.gridCellRowAlignment(this._tag)
  }

  set rowAlignment(rowAlignment) {
    binding.gridCellRowAlignment(this._tag, rowAlignment)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitGridCell }
    }
  }
}

exports.PLACEMENT = {
  INHERITED: binding.GRID_PLACEMENT_INHERITED,
  NONE: binding.GRID_PLACEMENT_NONE,
  LEADING: binding.GRID_PLACEMENT_LEADING,
  TOP: binding.GRID_PLACEMENT_TOP,
  TRAILING: binding.GRID_PLACEMENT_TRAILING,
  BOTTOM: binding.GRID_PLACEMENT_BOTTOM,
  CENTER: binding.GRID_PLACEMENT_CENTER,
  FILL: binding.GRID_PLACEMENT_FILL
}
