import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import AppKitView = require('./view')

/** A grid cell, as an `NSGridCell`. */
interface AppKitGridCell {
  get contentView(): AppKitView | null
  set contentView(value: Wrapper | null)

  xPlacement: number

  yPlacement: number

  rowAlignment: number

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitGridCell {
  protected constructor()

  static readonly Placement: {
    readonly Inherited: number
    readonly None: number
    readonly Leading: number
    readonly Top: number
    readonly Trailing: number
    readonly Bottom: number
    readonly Center: number
    readonly Fill: number
  }
}

export = AppKitGridCell
