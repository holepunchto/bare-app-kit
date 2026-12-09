const binding = require('../binding')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')
const { WRAP } = wrap
const { KEY, wrapAttributes, unwrapAttributes } = require('./attributes')

module.exports = exports = class AppKitAttributedString {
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

  // `initWithString:attributes:`, or `initWithString:` without attributes.
  _init(string, attributes = {}) {
    return binding.attributedStringInit(string, unwrapAttributes(attributes), false)
  }

  get string() {
    return binding.attributedStringString(this._tag)
  }

  get length() {
    return binding.attributedStringLength(this._tag)
  }

  // `attributesAtIndex:effectiveRange:`, with the range that the out parameter
  // gives.
  attributesAtIndexEffectiveRange(location) {
    const { result, effectiveRange } = binding.attributedStringAttributesAtIndex(
      this._tag,
      location
    )

    return { result: wrapAttributes(result), effectiveRange }
  }

  attributedSubstringFromRange(location, length) {
    return wrap(
      AppKitAttributedString,
      binding.attributedStringAttributedSubstringFromRange(this._tag, location, length)
    )
  }

  mutableCopy() {
    const AppKitMutableAttributedString = require('./mutable-attributed-string')

    return wrap(AppKitMutableAttributedString, binding.attributedStringMutableCopy(this._tag))
  }

  boundingRectWithSize(width, height, options) {
    return binding.attributedStringBoundingRectWithSize(this._tag, width, height, options)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitAttributedString },

      string: this.string
    }
  }
}

exports.KEY = KEY
