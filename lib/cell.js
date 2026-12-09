const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')

module.exports = exports = class AppKitCell {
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

  get truncatesLastVisibleLine() {
    return binding.cellTruncatesLastVisibleLine(this._tag)
  }

  set truncatesLastVisibleLine(truncatesLastVisibleLine) {
    binding.cellTruncatesLastVisibleLine(this._tag, truncatesLastVisibleLine)
  }

  drawingRectForBounds(x, y, width, height) {
    return binding.cellDrawingRectForBounds(this._tag, x, y, width, height)
  }

  imageRectForBounds(x, y, width, height) {
    return binding.cellImageRectForBounds(this._tag, x, y, width, height)
  }

  titleRectForBounds(x, y, width, height) {
    return binding.cellTitleRectForBounds(this._tag, x, y, width, height)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitCell }
    }
  }
}
