import AppKitToolbarItem = require('./toolbar-item')

/** A toolbar item group, as an `NSToolbarItemGroup`. */
interface AppKitToolbarItemGroup extends AppKitToolbarItem<AppKitToolbarItem.Events> {
  /** A `SELECTION_MODE` constant. */
  selectionMode: number

  /** A `CONTROL_REPRESENTATION` constant. */
  controlRepresentation: number

  selectedIndex: number

  subitems: AppKitToolbarItem[]
}

declare class AppKitToolbarItemGroup {
  /** `initWithItemIdentifier:`. */
  constructor(identifier: string)

  static readonly SELECTION_MODE: {
    readonly SELECT_ONE: number
    readonly SELECT_ANY: number
    readonly MOMENTARY: number
  }

  static readonly CONTROL_REPRESENTATION: {
    readonly AUTOMATIC: number
    readonly EXPANDED: number
    readonly COLLAPSED: number
  }
}

export = AppKitToolbarItemGroup
