import { tag, handle, Dictionary, Handle } from 'bare-foundation-registry'
import AppKitView = require('./view')

/** A tracking area, as an `NSTrackingArea`. Its owner receives the events, such as `mouseEntered`. */
interface AppKitTrackingArea {
  readonly rect: AppKitView.Rect

  /** `Options` flags combined with `|`. */
  readonly options: number

  readonly owner: AppKitView | null

  /** The user info, as Foundation values cross, or `null`. */
  readonly userInfo: Dictionary | null

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitTrackingArea {
  /** `initWithRect:options:owner:userInfo:`. */
  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    options: number,
    owner: AppKitView | null,
    userInfo: Dictionary | null
  )

  static readonly Options: {
    readonly MouseEnteredAndExited: number
    readonly MouseMoved: number
    readonly CursorUpdate: number
    readonly ActiveWhenFirstResponder: number
    readonly ActiveInKeyWindow: number
    readonly ActiveInActiveApp: number
    readonly ActiveAlways: number
    readonly AssumeInside: number
    readonly InVisibleRect: number
    readonly EnabledDuringMouseDrag: number
  }
}

export = AppKitTrackingArea
