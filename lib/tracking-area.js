const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const FoundationObject = require('bare-foundation/object')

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

  // `initWithRect:options:owner:userInfo:`.
  _init(x, y, width, height, options, owner, userInfo) {
    const tag = binding.trackingAreaInit(
      x,
      y,
      width,
      height,
      options,
      adopt(owner),
      registry.toNullableDictionary(binding, userInfo, 'userInfo')
    )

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

  get userInfo() {
    // An object without a wrapper here is not claimed for the Foundation
    // wrapper, so that a wrapper of its own class can still be made for it.
    return binding.trackingAreaUserInfo(
      this._tag,
      (tag) => binding.wrapper(tag) || FoundationObject[registry.from](binding.handle(tag))
    )
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTrackingArea },

      rect: this.rect,
      options: this.options
    }
  }
}

exports.Options = {
  MouseEnteredAndExited: binding.TRACKING_AREA_OPTIONS_MOUSE_ENTERED_AND_EXITED,
  MouseMoved: binding.TRACKING_AREA_OPTIONS_MOUSE_MOVED,
  CursorUpdate: binding.TRACKING_AREA_OPTIONS_CURSOR_UPDATE,
  ActiveWhenFirstResponder: binding.TRACKING_AREA_OPTIONS_ACTIVE_WHEN_FIRST_RESPONDER,
  ActiveInKeyWindow: binding.TRACKING_AREA_OPTIONS_ACTIVE_IN_KEY_WINDOW,
  ActiveInActiveApp: binding.TRACKING_AREA_OPTIONS_ACTIVE_IN_ACTIVE_APP,
  ActiveAlways: binding.TRACKING_AREA_OPTIONS_ACTIVE_ALWAYS,
  AssumeInside: binding.TRACKING_AREA_OPTIONS_ASSUME_INSIDE,
  InVisibleRect: binding.TRACKING_AREA_OPTIONS_IN_VISIBLE_RECT,
  EnabledDuringMouseDrag: binding.TRACKING_AREA_OPTIONS_ENABLED_DURING_MOUSE_DRAG
}
