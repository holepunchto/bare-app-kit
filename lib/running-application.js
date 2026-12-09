const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { toURL } = require('./url')

module.exports = exports = class AppKitRunningApplication {
  constructor(...args) {
    if (args[0] !== WRAP) throw new TypeError('RunningApplication cannot be instantiated directly')

    this._tag = args[1]

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  get processIdentifier() {
    return binding.runningApplicationProcessIdentifier(this._tag)
  }

  get bundleIdentifier() {
    return binding.runningApplicationBundleIdentifier(this._tag)
  }

  get localizedName() {
    return binding.runningApplicationLocalizedName(this._tag)
  }

  get bundleURL() {
    return toURL(binding.runningApplicationBundleURL(this._tag))
  }

  get terminated() {
    return binding.runningApplicationTerminated(this._tag)
  }

  get active() {
    return binding.runningApplicationActive(this._tag)
  }

  terminate() {
    return binding.runningApplicationTerminate(this._tag)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitRunningApplication },

      processIdentifier: this.processIdentifier,
      bundleIdentifier: this.bundleIdentifier
    }
  }
}
