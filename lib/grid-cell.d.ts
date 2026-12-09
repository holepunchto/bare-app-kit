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

  static readonly PLACEMENT: {
    readonly INHERITED: number
    readonly NONE: number
    readonly LEADING: number
    readonly TOP: number
    readonly TRAILING: number
    readonly BOTTOM: number
    readonly CENTER: number
    readonly FILL: number
  }
}

export = AppKitGridCell
