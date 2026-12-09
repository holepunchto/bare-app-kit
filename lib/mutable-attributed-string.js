const binding = require('../binding')
const { adopt } = require('./handle')
const { toAttributeValue, unwrapAttributes } = require('./attributes')
const AppKitAttributedString = require('./attributed-string')

module.exports = class AppKitMutableAttributedString extends AppKitAttributedString {
  // `initWithString:attributes:`, or `initWithString:` without attributes.
  _init(string, attributes = {}) {
    return binding.attributedStringInit(string, unwrapAttributes(attributes), true)
  }

  setAttributes(attributes, location, length) {
    binding.attributedStringSetAttributes(this._tag, unwrapAttributes(attributes), location, length)
    return this
  }

  addAttributes(attributes, location, length) {
    binding.attributedStringAddAttributes(this._tag, unwrapAttributes(attributes), location, length)
    return this
  }

  addAttribute(name, value, location, length) {
    binding.attributedStringAddAttribute(
      this._tag,
      name,
      { [name]: toAttributeValue(name, value) },
      location,
      length
    )
    return this
  }

  removeAttribute(name, location, length) {
    binding.attributedStringRemoveAttribute(this._tag, name, location, length)
    return this
  }

  setAttributedString(attrString) {
    binding.attributedStringSetAttributedString(this._tag, adopt(attrString))
    return this
  }

  appendAttributedString(attrString) {
    binding.attributedStringAppendAttributedString(this._tag, adopt(attrString))
    return this
  }

  replaceCharactersInRangeWithString(location, length, string) {
    binding.attributedStringReplaceCharactersInRange(this._tag, location, length, string)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitMutableAttributedString },

      string: this.string
    }
  }
}
