import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitGridCell = require('./grid-cell')

/** A grid row, as an `NSGridRow`. */
interface AppKitGridRow {
  readonly numberOfCells: number

  height: number

  topPadding: number

  bottomPadding: number

  yPlacement: number

  rowAlignment: number

  hidden: boolean

  cellAtIndex(index: number): AppKitGridCell | null

  mergeCellsInRange(location: number, length: number): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitGridRow {
  protected constructor()

  static readonly ALIGNMENT: {
    readonly INHERITED: number
    readonly NONE: number
    readonly FIRST_BASELINE: number
    readonly LAST_BASELINE: number
  }
}

export = AppKitGridRow
