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

  static readonly Alignment: {
    readonly Inherited: number
    readonly None: number
    readonly FirstBaseline: number
    readonly LastBaseline: number
  }
}

export = AppKitGridRow
