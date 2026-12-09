const binding = require('../binding')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')
const { WRAP } = wrap

module.exports = exports = class AppKitAppearance {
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

  static appearanceNamed(name) {
    return wrap(AppKitAppearance, binding.appearanceNamed(name))
  }

  static get currentDrawingAppearance() {
    return wrap(AppKitAppearance, binding.appearanceCurrent())
  }

  get name() {
    return binding.appearanceName(this._tag)
  }

  bestMatchFromAppearancesWithNames(names) {
    return binding.appearanceBestMatch(this._tag, names)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitAppearance }
    }
  }
}
