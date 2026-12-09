import AppKitGraphicsContext = require('./graphics-context')
import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitView = require('./view')
import AppKitTrackingArea = require('./tracking-area')

/** An event, as an `NSEvent`. */
interface AppKitEvent {
  /** A `TYPE` constant. */
  readonly type: number

  /** An `MODIFIER_FLAGS` constant. */
  readonly modifierFlags: number

  readonly timestamp: number

  readonly windowNumber: number

  readonly clickCount: number

  readonly buttonNumber: number

  readonly pressure: number

  readonly locationInWindow: { x: number; y: number }

  readonly deltaX: number

  readonly deltaY: number

  readonly scrollingDeltaX: number

  readonly scrollingDeltaY: number

  readonly magnification: number

  readonly characters: string | null

  /** Only for an event of type `MOUSE_ENTERED` or `MOUSE_EXITED`, or a cursor update. Any other event throws. */
  readonly trackingArea: AppKitTrackingArea | null

  readonly charactersIgnoringModifiers: string | null

  readonly keyCode: number

  readonly ARepeat: boolean

  readonly [tag]: number

  readonly [handle]: Handle
}

/** A monitor added with `addLocalMonitorForEventsMatchingMask()`. */
interface AppKitEventMonitor {
  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitEvent {
  protected constructor()

  static mouseEventWithType(
    type: number,
    x: number,
    y: number,
    modifierFlags: number,
    timestamp: number,
    windowNumber: number,
    context: AppKitGraphicsContext | null,
    eventNumber: number,
    clickCount: number,
    pressure: number
  ): AppKitEvent | null

  /**
   * Call `handler` with every event matching the `MASK` bits in `mask` that the
   * application dispatches, before it is sent on. The handler returns the event
   * to send, or `null` to drop it.
   */
  static addLocalMonitorForEventsMatchingMask(
    mask: number,
    handler: (event: AppKitEvent) => AppKitEvent | null
  ): AppKitEventMonitor

  static removeMonitor(monitor: AppKitEventMonitor): void

  static readonly modifierFlags: number

  static readonly mouseLocation: AppKitView.Point

  static readonly pressedMouseButtons: number

  static readonly doubleClickInterval: number

  static readonly TYPE: {
    readonly LEFT_MOUSE_DOWN: number
    readonly LEFT_MOUSE_UP: number
    readonly RIGHT_MOUSE_DOWN: number
    readonly RIGHT_MOUSE_UP: number
    readonly MOUSE_MOVED: number
    readonly LEFT_MOUSE_DRAGGED: number
    readonly RIGHT_MOUSE_DRAGGED: number
    readonly MOUSE_ENTERED: number
    readonly MOUSE_EXITED: number
    readonly KEY_DOWN: number
    readonly KEY_UP: number
    readonly FLAGS_CHANGED: number
    readonly SCROLL_WHEEL: number
    readonly OTHER_MOUSE_DOWN: number
    readonly OTHER_MOUSE_UP: number
    readonly MAGNIFY: number
    readonly SWIPE: number
    readonly ROTATE: number
  }

  /** `MASK` flags combined with `|`, except for `ANY`. */
  static readonly MASK: {
    readonly LEFT_MOUSE_DOWN: number
    readonly LEFT_MOUSE_UP: number
    readonly RIGHT_MOUSE_DOWN: number
    readonly RIGHT_MOUSE_UP: number
    readonly MOUSE_MOVED: number
    readonly LEFT_MOUSE_DRAGGED: number
    readonly RIGHT_MOUSE_DRAGGED: number
    readonly MOUSE_ENTERED: number
    readonly MOUSE_EXITED: number
    readonly KEY_DOWN: number
    readonly KEY_UP: number
    readonly FLAGS_CHANGED: number
    readonly SCROLL_WHEEL: number
    readonly OTHER_MOUSE_DOWN: number
    readonly OTHER_MOUSE_UP: number
    readonly MAGNIFY: number
    readonly SWIPE: number
    readonly ROTATE: number
    readonly ANY: number
  }

  static readonly MODIFIER_FLAGS: {
    readonly CAPS_LOCK: number
    readonly SHIFT: number
    readonly CONTROL: number
    readonly OPTION: number
    readonly COMMAND: number
    readonly FUNCTION: number
  }
}

export = AppKitEvent
