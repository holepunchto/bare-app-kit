import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import EventEmitter from 'bare-events'
import AppKitToolbarItem = require('./toolbar-item')

/** A toolbar, as an `NSToolbar`. */
interface AppKitToolbar<
  M extends Record<keyof M, unknown[]> = AppKitToolbar.Events
> extends EventEmitter<M> {
  readonly items: AppKitToolbarItem[]

  /**
   * The answer to `toolbar:itemForItemIdentifier:willBeInsertedIntoToolbar:`. An item only reports
   * its events while something keeps it, so keep the items a toolbar shows.
   */
  itemForItemIdentifier: ((identifier: string, willBeInserted: boolean) => Wrapper | null) | null

  /** The answer to `toolbarAllowedItemIdentifiers:`. `null` answers `[]`. */
  allowedItemIdentifiers: (() => string[]) | null

  /** The answer to `toolbarDefaultItemIdentifiers:`. `null` answers `[]`. */
  defaultItemIdentifiers: (() => string[]) | null

  /** A `ToolbarItem.IDENTIFIER` constant. */
  readonly identifier: string | null

  /** A `DISPLAY_MODE` constant. */
  displayMode: number

  /** A `ToolbarItem.IDENTIFIER` constant. */
  selectedItemIdentifier: string | null

  centeredItemIdentifiers: string[]

  visible: boolean

  allowsUserCustomization: boolean

  allowsExtensionItems: boolean

  autosavesConfiguration: boolean

  readonly customizationPaletteIsRunning: boolean

  insertItemWithItemIdentifier(identifier: string, index: number): this

  removeItemAtIndex(index: number): this

  runCustomizationPalette(): this

  validateVisibleItems(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitToolbar<M extends Record<keyof M, unknown[]> = AppKitToolbar.Events> {
  /** `initWithIdentifier:`. */
  constructor(identifier: string)

  static readonly DISPLAY_MODE: {
    readonly DEFAULT: number
    readonly ICON_AND_LABEL: number
    readonly ICON_ONLY: number
    readonly LABEL_ONLY: number
  }
}

declare namespace AppKitToolbar {
  export interface Events {
    willAddItem: []
    didRemoveItem: []
  }
}

export = AppKitToolbar
