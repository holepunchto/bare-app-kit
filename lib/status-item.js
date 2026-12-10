const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const observe = require('./events')
const retain = require('./retain')
const EventEmitter = require('bare-events')
const AppKitMenu = require('./menu')
const AppKitButton = require('./button')

module.exports = exports = class AppKitStatusItem extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

    this._menu = null
    this._button = null

    if (tag === null) {
      throw new TypeError(
        'StatusItem cannot be instantiated directly, use StatusBar.statusItemWithLength()'
      )
    }

    this._tag = tag

    this._token = binding.claim(this._tag, this)

    observe(this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  get length() {
    return binding.statusItemLength(this._tag)
  }

  set length(length) {
    binding.statusItemLength(this._tag, length)
  }

  get visible() {
    return binding.statusItemVisible(this._tag)
  }

  set visible(visible) {
    binding.statusItemVisible(this._tag, visible)
  }

  get menu() {
    return retain(this, '_menu', AppKitMenu, binding.statusItemMenu(this._tag))
  }

  set menu(menu) {
    binding.statusItemMenu(this._tag, adopt(menu))

    this._menu = menu
  }

  get button() {
    return retain(this, '_button', AppKitButton, binding.statusItemButton(this._tag))
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitStatusItem }
    }
  }
}
