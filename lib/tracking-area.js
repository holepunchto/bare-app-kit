const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')

module.exports = exports = class AppKitTrackingArea {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._owner = null
    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  // `initWithRect:options:owner:userInfo:`, without the user info.
  _init(x, y, width, height, options, owner) {
    const tag = binding.trackingAreaInit(x, y, width, height, options, adopt(owner))

    // AppKit holds the owner weakly.
    this._owner = owner

    return tag
  }

  get rect() {
    return binding.trackingAreaRect(this._tag)
  }

  get options() {
    return binding.trackingAreaOptions(this._tag)
  }

  get owner() {
    const tag = binding.trackingAreaOwner(this._tag)

    return tag === null ? null : binding.wrapper(tag) || null
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTrackingArea },

      rect: this.rect,
      options: this.options
    }
  }
}

exports.OPTIONS = {
  MOUSE_ENTERED_AND_EXITED: binding.TRACKING_AREA_OPTIONS_MOUSE_ENTERED_AND_EXITED,
  MOUSE_MOVED: binding.TRACKING_AREA_OPTIONS_MOUSE_MOVED,
  CURSOR_UPDATE: binding.TRACKING_AREA_OPTIONS_CURSOR_UPDATE,
  ACTIVE_WHEN_FIRST_RESPONDER: binding.TRACKING_AREA_OPTIONS_ACTIVE_WHEN_FIRST_RESPONDER,
  ACTIVE_IN_KEY_WINDOW: binding.TRACKING_AREA_OPTIONS_ACTIVE_IN_KEY_WINDOW,
  ACTIVE_IN_ACTIVE_APP: binding.TRACKING_AREA_OPTIONS_ACTIVE_IN_ACTIVE_APP,
  ACTIVE_ALWAYS: binding.TRACKING_AREA_OPTIONS_ACTIVE_ALWAYS,
  ASSUME_INSIDE: binding.TRACKING_AREA_OPTIONS_ASSUME_INSIDE,
  IN_VISIBLE_RECT: binding.TRACKING_AREA_OPTIONS_IN_VISIBLE_RECT,
  ENABLED_DURING_MOUSE_DRAG: binding.TRACKING_AREA_OPTIONS_ENABLED_DURING_MOUSE_DRAG
}
