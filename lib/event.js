const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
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
        adopt(context),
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

        return event === undefined ? undefined : adopt(event)
      })
    )
  }

  static removeMonitor(monitor) {
    binding.eventRemoveMonitor(adopt(monitor))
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

exports.Type = {
  LeftMouseDown: binding.EVENT_TYPE_LEFT_MOUSE_DOWN,
  LeftMouseUp: binding.EVENT_TYPE_LEFT_MOUSE_UP,
  RightMouseDown: binding.EVENT_TYPE_RIGHT_MOUSE_DOWN,
  RightMouseUp: binding.EVENT_TYPE_RIGHT_MOUSE_UP,
  MouseMoved: binding.EVENT_TYPE_MOUSE_MOVED,
  LeftMouseDragged: binding.EVENT_TYPE_LEFT_MOUSE_DRAGGED,
  RightMouseDragged: binding.EVENT_TYPE_RIGHT_MOUSE_DRAGGED,
  MouseEntered: binding.EVENT_TYPE_MOUSE_ENTERED,
  MouseExited: binding.EVENT_TYPE_MOUSE_EXITED,
  KeyDown: binding.EVENT_TYPE_KEY_DOWN,
  KeyUp: binding.EVENT_TYPE_KEY_UP,
  FlagsChanged: binding.EVENT_TYPE_FLAGS_CHANGED,
  ScrollWheel: binding.EVENT_TYPE_SCROLL_WHEEL,
  OtherMouseDown: binding.EVENT_TYPE_OTHER_MOUSE_DOWN,
  OtherMouseUp: binding.EVENT_TYPE_OTHER_MOUSE_UP,
  Magnify: binding.EVENT_TYPE_MAGNIFY,
  Swipe: binding.EVENT_TYPE_SWIPE,
  Rotate: binding.EVENT_TYPE_ROTATE
}

exports.Mask = {
  LeftMouseDown: binding.EVENT_MASK_LEFT_MOUSE_DOWN,
  LeftMouseUp: binding.EVENT_MASK_LEFT_MOUSE_UP,
  RightMouseDown: binding.EVENT_MASK_RIGHT_MOUSE_DOWN,
  RightMouseUp: binding.EVENT_MASK_RIGHT_MOUSE_UP,
  MouseMoved: binding.EVENT_MASK_MOUSE_MOVED,
  LeftMouseDragged: binding.EVENT_MASK_LEFT_MOUSE_DRAGGED,
  RightMouseDragged: binding.EVENT_MASK_RIGHT_MOUSE_DRAGGED,
  MouseEntered: binding.EVENT_MASK_MOUSE_ENTERED,
  MouseExited: binding.EVENT_MASK_MOUSE_EXITED,
  KeyDown: binding.EVENT_MASK_KEY_DOWN,
  KeyUp: binding.EVENT_MASK_KEY_UP,
  FlagsChanged: binding.EVENT_MASK_FLAGS_CHANGED,
  ScrollWheel: binding.EVENT_MASK_SCROLL_WHEEL,
  OtherMouseDown: binding.EVENT_MASK_OTHER_MOUSE_DOWN,
  OtherMouseUp: binding.EVENT_MASK_OTHER_MOUSE_UP,
  Magnify: binding.EVENT_MASK_MAGNIFY,
  Swipe: binding.EVENT_MASK_SWIPE,
  Rotate: binding.EVENT_MASK_ROTATE,
  Any: binding.EVENT_MASK_ANY
}

exports.ModifierFlags = {
  CapsLock: binding.EVENT_MODIFIER_CAPS_LOCK,
  Shift: binding.EVENT_MODIFIER_SHIFT,
  Control: binding.EVENT_MODIFIER_CONTROL,
  Option: binding.EVENT_MODIFIER_OPTION,
  Command: binding.EVENT_MODIFIER_COMMAND,
  Function: binding.EVENT_MODIFIER_FUNCTION
}
