const binding = require('../binding')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')
const { WRAP } = wrap
const AppKitImage = require('./image')

module.exports = exports = class AppKitCursor {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  static get arrowCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_ARROW))
  }

  static get IBeamCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_IBEAM))
  }

  static get IBeamCursorForVerticalLayout() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_IBEAM_VERTICAL))
  }

  static get crosshairCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_CROSSHAIR))
  }

  static get pointingHandCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_POINTING_HAND))
  }

  static get closedHandCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_CLOSED_HAND))
  }

  static get openHandCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_OPEN_HAND))
  }

  static get resizeLeftCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_RESIZE_LEFT))
  }

  static get resizeRightCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_RESIZE_RIGHT))
  }

  static get resizeLeftRightCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_RESIZE_LEFT_RIGHT))
  }

  static get resizeUpCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_RESIZE_UP))
  }

  static get resizeDownCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_RESIZE_DOWN))
  }

  static get resizeUpDownCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_RESIZE_UP_DOWN))
  }

  static get disappearingItemCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_DISAPPEARING_ITEM))
  }

  static get operationNotAllowedCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_OPERATION_NOT_ALLOWED))
  }

  static get dragLinkCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_DRAG_LINK))
  }

  static get dragCopyCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_DRAG_COPY))
  }

  static get contextualMenuCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_CONTEXTUAL_MENU))
  }

  static get currentCursor() {
    return wrap(AppKitCursor, binding.cursorSystem(binding.CURSOR_CURRENT))
  }

  static hide() {
    return binding.cursorHide()
  }

  static unhide() {
    return binding.cursorUnhide()
  }

  static pop() {
    return binding.cursorPop()
  }

  get image() {
    return wrap(AppKitImage, binding.cursorImage(this._tag))
  }

  get hotSpot() {
    return binding.cursorHotSpot(this._tag)
  }

  set() {
    binding.cursorSet(this._tag)
    return this
  }

  push() {
    binding.cursorPush(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitCursor }
    }
  }
}
