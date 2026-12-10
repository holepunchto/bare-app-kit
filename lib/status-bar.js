const { WRAP } = require('./wrap')
const binding = require('../binding')
const { adopt } = require('./handle')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')
const AppKitStatusItem = require('./status-item')

module.exports = exports = class AppKitStatusBar {
  constructor(...args) {
    if (args[0] !== WRAP) throw new TypeError('StatusBar cannot be instantiated directly')

    this._tag = args[1]

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  static get systemStatusBar() {
    return wrap(AppKitStatusBar, binding.statusBarSystemStatusBar())
  }

  get thickness() {
    return binding.statusBarThickness(this._tag)
  }

  statusItemWithLength(length) {
    return wrap(AppKitStatusItem, binding.statusBarStatusItemWithLength(this._tag, length))
  }

  removeStatusItem(item) {
    binding.statusBarRemoveStatusItem(this._tag, adopt(item))
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitStatusBar },

      thickness: this.thickness
    }
  }
}
