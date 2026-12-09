const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')

module.exports = exports = class AppKitColorSpace {
  constructor(...args) {
    if (args[0] !== WRAP) throw new TypeError('ColorSpace cannot be instantiated directly')

    this._tag = args[1]

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  static get sRGBColorSpace() {
    return named(binding.COLOR_SPACE_SRGB)
  }

  static get extendedSRGBColorSpace() {
    return named(binding.COLOR_SPACE_EXTENDED_SRGB)
  }

  static get displayP3ColorSpace() {
    return named(binding.COLOR_SPACE_DISPLAY_P3)
  }

  static get genericRGBColorSpace() {
    return named(binding.COLOR_SPACE_GENERIC_RGB)
  }

  static get deviceRGBColorSpace() {
    return named(binding.COLOR_SPACE_DEVICE_RGB)
  }

  static get genericGrayColorSpace() {
    return named(binding.COLOR_SPACE_GENERIC_GRAY)
  }

  static get deviceGrayColorSpace() {
    return named(binding.COLOR_SPACE_DEVICE_GRAY)
  }

  get localizedName() {
    return binding.colorSpaceLocalizedName(this._tag)
  }

  get numberOfColorComponents() {
    return binding.colorSpaceNumberOfColorComponents(this._tag)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitColorSpace },

      localizedName: this.localizedName
    }
  }
}

function named(name) {
  return wrap(exports, binding.colorSpaceNamed(name))
}
