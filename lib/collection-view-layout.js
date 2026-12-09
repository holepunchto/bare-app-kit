const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')

module.exports = exports = class AppKitCollectionViewLayout {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  _init() {
    throw new TypeError(
      'CollectionViewLayout is abstract, use a subclass such as CollectionViewFlowLayout'
    )
  }

  invalidateLayout() {
    binding.collectionViewLayoutInvalidateLayout(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitCollectionViewLayout }
    }
  }
}
