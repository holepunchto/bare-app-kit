import { tag, handle, Handle } from 'bare-foundation-registry'
import EventEmitter from 'bare-events'

/** A table column, as an `NSTableColumn`. */
interface AppKitTableColumn extends EventEmitter<{}> {
  readonly identifier: string | null

  title: string

  width: number

  minWidth: number

  maxWidth: number

  resizingMask: number

  editable: boolean

  hidden: boolean

  sizeToFit(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitTableColumn {
  /** `initWithIdentifier:`. */
  constructor(identifier: string)

  static readonly ResizingOptions: {
    readonly NoResizing: number
    readonly AutoresizingMask: number
    readonly UserResizingMask: number
  }
}

export = AppKitTableColumn
