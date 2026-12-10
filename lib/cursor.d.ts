import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitImage = require('./image')
import AppKitView = require('./view')

/** A cursor, as an `NSCursor`. */
interface AppKitCursor {
  readonly image: AppKitImage | null

  readonly hotSpot: AppKitView.Point

  set(): this

  push(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitCursor {
  protected constructor()

  static readonly arrowCursor: AppKitCursor | null

  static readonly IBeamCursor: AppKitCursor | null

  static readonly IBeamCursorForVerticalLayout: AppKitCursor | null

  static readonly crosshairCursor: AppKitCursor | null

  static readonly pointingHandCursor: AppKitCursor | null

  static readonly closedHandCursor: AppKitCursor | null

  static readonly openHandCursor: AppKitCursor | null

  static readonly resizeLeftCursor: AppKitCursor | null

  static readonly resizeRightCursor: AppKitCursor | null

  static readonly resizeLeftRightCursor: AppKitCursor | null

  static readonly resizeUpCursor: AppKitCursor | null

  static readonly resizeDownCursor: AppKitCursor | null

  static readonly resizeUpDownCursor: AppKitCursor | null

  static readonly disappearingItemCursor: AppKitCursor | null

  static readonly operationNotAllowedCursor: AppKitCursor | null

  static readonly dragLinkCursor: AppKitCursor | null

  static readonly dragCopyCursor: AppKitCursor | null

  static readonly contextualMenuCursor: AppKitCursor | null

  static readonly currentCursor: AppKitCursor

  static hide(): void

  static unhide(): void

  static pop(): void
}

export = AppKitCursor
