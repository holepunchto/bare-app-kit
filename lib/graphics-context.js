const binding = require('../binding')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')
const { WRAP } = wrap

module.exports = exports = class AppKitGraphicsContext {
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

  static get currentContext() {
    return wrap(AppKitGraphicsContext, binding.graphicsContextCurrent())
  }

  static saveGraphicsState() {
    return binding.graphicsContextSave()
  }

  static restoreGraphicsState() {
    return binding.graphicsContextRestore()
  }

  get shouldAntialias() {
    return binding.graphicsContextShouldAntialias(this._tag)
  }

  set shouldAntialias(shouldAntialias) {
    binding.graphicsContextShouldAntialias(this._tag, shouldAntialias)
  }

  get imageInterpolation() {
    return binding.graphicsContextImageInterpolation(this._tag)
  }

  set imageInterpolation(imageInterpolation) {
    binding.graphicsContextImageInterpolation(this._tag, imageInterpolation)
  }

  get compositingOperation() {
    return binding.graphicsContextCompositingOperation(this._tag)
  }

  set compositingOperation(compositingOperation) {
    binding.graphicsContextCompositingOperation(this._tag, compositingOperation)
  }

  get flipped() {
    return binding.graphicsContextFlipped(this._tag)
  }

  flushGraphics() {
    binding.graphicsContextFlush(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitGraphicsContext }
    }
  }
}
