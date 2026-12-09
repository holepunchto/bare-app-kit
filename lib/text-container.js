const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')

module.exports = exports = class AppKitTextContainer {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)
  }

  // `initWithSize:`.
  _init(width, height) {
    return binding.textContainerInit(width, height)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  get lineFragmentPadding() {
    return binding.textContainerLineFragmentPadding(this._tag)
  }

  set lineFragmentPadding(lineFragmentPadding) {
    binding.textContainerLineFragmentPadding(this._tag, lineFragmentPadding)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTextContainer }
    }
  }
}
