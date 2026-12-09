const binding = require('../binding')
const registry = require('bare-foundation-registry')
const scratch = require('./scratch')
const wrap = require('./wrap')
const AppKitTrackingArea = require('./tracking-area')
const { WRAP } = wrap

module.exports = exports = class AppKitEvent {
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

  static mouseEventWithType(
    type,
    x,
    y,
    modifierFlags,
    timestamp,
    windowNumber,
    context,
    eventNumber,
    clickCount,
    pressure
  ) {
    return wrap(
      AppKitEvent,
      binding.eventMouseEvent(
        type,
        x,
        y,
        modifierFlags,
        timestamp,
        windowNumber,
        context === null ? null : context[registry.tag],
        eventNumber,
        clickCount,
        pressure
      )
    )
  }

  static addLocalMonitorForEventsMatchingMask(mask, handler) {
    return wrap(
      AppKitEventMonitor,
      binding.eventAddLocalMonitor(mask, (tag) => {
        const event = handler(wrap(AppKitEvent, tag))

        return event === null ? null : event[registry.tag]
      })
    )
  }

  static removeMonitor(monitor) {
    binding.eventRemoveMonitor(monitor[registry.tag])
  }

  static get modifierFlags() {
    return binding.eventCurrentModifierFlags()
  }

  static get mouseLocation() {
    return binding.eventCurrentMouseLocation()
  }

  static get pressedMouseButtons() {
    return binding.eventCurrentPressedMouseButtons()
  }

  static get doubleClickInterval() {
    return binding.eventDoubleClickInterval()
  }

  get type() {
    return binding.eventType(this._tag)
  }

  get modifierFlags() {
    return binding.eventModifierFlags(this._tag)
  }

  get timestamp() {
    return binding.eventTimestamp(this._tag)
  }

  get windowNumber() {
    return binding.eventWindowNumber(this._tag)
  }

  get clickCount() {
    return binding.eventClickCount(this._tag)
  }

  get buttonNumber() {
    return binding.eventButtonNumber(this._tag)
  }

  get pressure() {
    return binding.eventPressure(this._tag)
  }

  get locationInWindow() {
    binding.eventLocationInWindowInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1] }
  }

  get deltaX() {
    return binding.eventDeltaX(this._tag)
  }

  get deltaY() {
    return binding.eventDeltaY(this._tag)
  }

  get scrollingDeltaX() {
    return binding.eventScrollingDeltaX(this._tag)
  }

  get scrollingDeltaY() {
    return binding.eventScrollingDeltaY(this._tag)
  }

  get magnification() {
    return binding.eventMagnification(this._tag)
  }

  get characters() {
    return binding.eventCharacters(this._tag)
  }

  get trackingArea() {
    return wrap(AppKitTrackingArea, binding.eventTrackingArea(this._tag))
  }

  get charactersIgnoringModifiers() {
    return binding.eventCharactersIgnoringModifiers(this._tag)
  }

  get keyCode() {
    return binding.eventKeyCode(this._tag)
  }

  get ARepeat() {
    return binding.eventRepeat(this._tag)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitEvent }
    }
  }
}

class AppKitEventMonitor {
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

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitEventMonitor }
    }
  }
}

exports.TYPE = {
  LEFT_MOUSE_DOWN: binding.EVENT_TYPE_LEFT_MOUSE_DOWN,
  LEFT_MOUSE_UP: binding.EVENT_TYPE_LEFT_MOUSE_UP,
  RIGHT_MOUSE_DOWN: binding.EVENT_TYPE_RIGHT_MOUSE_DOWN,
  RIGHT_MOUSE_UP: binding.EVENT_TYPE_RIGHT_MOUSE_UP,
  MOUSE_MOVED: binding.EVENT_TYPE_MOUSE_MOVED,
  LEFT_MOUSE_DRAGGED: binding.EVENT_TYPE_LEFT_MOUSE_DRAGGED,
  RIGHT_MOUSE_DRAGGED: binding.EVENT_TYPE_RIGHT_MOUSE_DRAGGED,
  MOUSE_ENTERED: binding.EVENT_TYPE_MOUSE_ENTERED,
  MOUSE_EXITED: binding.EVENT_TYPE_MOUSE_EXITED,
  KEY_DOWN: binding.EVENT_TYPE_KEY_DOWN,
  KEY_UP: binding.EVENT_TYPE_KEY_UP,
  FLAGS_CHANGED: binding.EVENT_TYPE_FLAGS_CHANGED,
  SCROLL_WHEEL: binding.EVENT_TYPE_SCROLL_WHEEL,
  OTHER_MOUSE_DOWN: binding.EVENT_TYPE_OTHER_MOUSE_DOWN,
  OTHER_MOUSE_UP: binding.EVENT_TYPE_OTHER_MOUSE_UP,
  MAGNIFY: binding.EVENT_TYPE_MAGNIFY,
  SWIPE: binding.EVENT_TYPE_SWIPE,
  ROTATE: binding.EVENT_TYPE_ROTATE
}

exports.MASK = {
  LEFT_MOUSE_DOWN: binding.EVENT_MASK_LEFT_MOUSE_DOWN,
  LEFT_MOUSE_UP: binding.EVENT_MASK_LEFT_MOUSE_UP,
  RIGHT_MOUSE_DOWN: binding.EVENT_MASK_RIGHT_MOUSE_DOWN,
  RIGHT_MOUSE_UP: binding.EVENT_MASK_RIGHT_MOUSE_UP,
  MOUSE_MOVED: binding.EVENT_MASK_MOUSE_MOVED,
  LEFT_MOUSE_DRAGGED: binding.EVENT_MASK_LEFT_MOUSE_DRAGGED,
  RIGHT_MOUSE_DRAGGED: binding.EVENT_MASK_RIGHT_MOUSE_DRAGGED,
  MOUSE_ENTERED: binding.EVENT_MASK_MOUSE_ENTERED,
  MOUSE_EXITED: binding.EVENT_MASK_MOUSE_EXITED,
  KEY_DOWN: binding.EVENT_MASK_KEY_DOWN,
  KEY_UP: binding.EVENT_MASK_KEY_UP,
  FLAGS_CHANGED: binding.EVENT_MASK_FLAGS_CHANGED,
  SCROLL_WHEEL: binding.EVENT_MASK_SCROLL_WHEEL,
  OTHER_MOUSE_DOWN: binding.EVENT_MASK_OTHER_MOUSE_DOWN,
  OTHER_MOUSE_UP: binding.EVENT_MASK_OTHER_MOUSE_UP,
  MAGNIFY: binding.EVENT_MASK_MAGNIFY,
  SWIPE: binding.EVENT_MASK_SWIPE,
  ROTATE: binding.EVENT_MASK_ROTATE,
  ANY: binding.EVENT_MASK_ANY
}

exports.MODIFIER_FLAGS = {
  CAPS_LOCK: binding.EVENT_MODIFIER_CAPS_LOCK,
  SHIFT: binding.EVENT_MODIFIER_SHIFT,
  CONTROL: binding.EVENT_MODIFIER_CONTROL,
  OPTION: binding.EVENT_MODIFIER_OPTION,
  COMMAND: binding.EVENT_MODIFIER_COMMAND,
  FUNCTION: binding.EVENT_MODIFIER_FUNCTION
}
