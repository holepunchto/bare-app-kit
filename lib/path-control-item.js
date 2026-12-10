const binding = require('../binding')
const { toURL } = require('./url')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const { WRAP } = wrap
const AppKitImage = require('./image')
const FoundationAttributedString = require('bare-foundation/attributed-string')

module.exports = exports = class AppKitPathControlItem {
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
    return binding.pathControlItemInit()
  }

  get title() {
    return binding.pathControlItemTitle(this._tag)
  }

  set title(title) {
    binding.pathControlItemTitle(this._tag, title)
  }

  get image() {
    return wrap(AppKitImage, binding.pathControlItemImage(this._tag))
  }

  set image(image) {
    binding.pathControlItemImage(this._tag, adopt(image))
  }

  get URL() {
    return toURL(binding.pathControlItemUrl(this._tag))
  }

  get attributedTitle() {
    return registry.wrap(
      binding,
      binding.pathControlItemAttributedTitle(this._tag),
      FoundationAttributedString
    )
  }

  set attributedTitle(attributedTitle) {
    binding.pathControlItemAttributedTitle(this._tag, adopt(attributedTitle))
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitPathControlItem }
    }
  }
}
