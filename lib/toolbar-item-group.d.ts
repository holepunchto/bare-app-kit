import AppKitToolbarItem = require('./toolbar-item')

/** A toolbar item group, as an `NSToolbarItemGroup`. */
interface AppKitToolbarItemGroup extends AppKitToolbarItem<AppKitToolbarItem.Events> {
  /** A `SelectionMode` constant. */
  selectionMode: number

  /** A `ControlRepresentation` constant. */
  controlRepresentation: number

  selectedIndex: number

  subitems: AppKitToolbarItem[]
}

declare class AppKitToolbarItemGroup {
  /** `initWithItemIdentifier:`. */
  constructor(identifier: string)

  static readonly SelectionMode: {
    readonly SelectOne: number
    readonly SelectAny: number
    readonly Momentary: number
  }

  static readonly ControlRepresentation: {
    readonly Automatic: number
    readonly Expanded: number
    readonly Collapsed: number
  }
}

export = AppKitToolbarItemGroup
