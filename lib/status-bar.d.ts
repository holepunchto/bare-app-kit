import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitStatusItem = require('./status-item')

/** A status bar, as an `NSStatusBar`. */
interface AppKitStatusBar {
  readonly thickness: number

  /** `length` is a number of points, `VariableStatusItemLength` or `SquareStatusItemLength`. */
  statusItemWithLength(length: number): AppKitStatusItem

  removeStatusItem(item: AppKitStatusItem): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitStatusBar {
  private constructor()

  static readonly systemStatusBar: AppKitStatusBar
}

export = AppKitStatusBar
