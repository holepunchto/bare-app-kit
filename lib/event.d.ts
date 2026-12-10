import AppKitGraphicsContext = require('./graphics-context')
import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitView = require('./view')
import AppKitTrackingArea = require('./tracking-area')

/** An event, as an `NSEvent`. */
interface AppKitEvent {
  /** A `Type` constant. */
  readonly type: number

  /** An `ModifierFlags` constant. */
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
   * Call `handler` with every event matching the `Mask` bits in `mask` that the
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

  static readonly Type: {
    readonly LeftMouseDown: number
    readonly LeftMouseUp: number
    readonly RightMouseDown: number
    readonly RightMouseUp: number
    readonly MouseMoved: number
    readonly LeftMouseDragged: number
    readonly RightMouseDragged: number
    readonly MouseEntered: number
    readonly MouseExited: number
    readonly KeyDown: number
    readonly KeyUp: number
    readonly FlagsChanged: number
    readonly ScrollWheel: number
    readonly OtherMouseDown: number
    readonly OtherMouseUp: number
    readonly Magnify: number
    readonly Swipe: number
    readonly Rotate: number
  }

  /** `Mask` flags combined with `|`, except for `ANY`. */
  static readonly Mask: {
    readonly LeftMouseDown: number
    readonly LeftMouseUp: number
    readonly RightMouseDown: number
    readonly RightMouseUp: number
    readonly MouseMoved: number
    readonly LeftMouseDragged: number
    readonly RightMouseDragged: number
    readonly MouseEntered: number
    readonly MouseExited: number
    readonly KeyDown: number
    readonly KeyUp: number
    readonly FlagsChanged: number
    readonly ScrollWheel: number
    readonly OtherMouseDown: number
    readonly OtherMouseUp: number
    readonly Magnify: number
    readonly Swipe: number
    readonly Rotate: number
    readonly Any: number
  }

  static readonly ModifierFlags: {
    readonly CapsLock: number
    readonly Shift: number
    readonly Control: number
    readonly Option: number
    readonly Command: number
    readonly Function: number
  }
}

export = AppKitEvent
