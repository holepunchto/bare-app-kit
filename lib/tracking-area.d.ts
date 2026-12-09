import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitView = require('./view')

/** A tracking area, as an `NSTrackingArea`. Its owner receives the events, such as `mouseEntered`. */
interface AppKitTrackingArea {
  readonly rect: AppKitView.Rect

  /** `OPTIONS` flags combined with `|`. */
  readonly options: number

  readonly owner: AppKitView | null

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitTrackingArea {
  /** `initWithRect:options:owner:userInfo:`, without the user info. */
  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    options: number,
    owner: AppKitView | null
  )

  static readonly OPTIONS: {
    readonly MOUSE_ENTERED_AND_EXITED: number
    readonly MOUSE_MOVED: number
    readonly CURSOR_UPDATE: number
    readonly ACTIVE_WHEN_FIRST_RESPONDER: number
    readonly ACTIVE_IN_KEY_WINDOW: number
    readonly ACTIVE_IN_ACTIVE_APP: number
    readonly ACTIVE_ALWAYS: number
    readonly ASSUME_INSIDE: number
    readonly IN_VISIBLE_RECT: number
    readonly ENABLED_DURING_MOUSE_DRAG: number
  }
}

export = AppKitTrackingArea
