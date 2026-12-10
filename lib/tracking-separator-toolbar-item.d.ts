import AppKitSplitView = require('./split-view')
import AppKitToolbarItem = require('./toolbar-item')

/** A tracking separator toolbar item, as an `NSTrackingSeparatorToolbarItem`. */
interface AppKitTrackingSeparatorToolbarItem extends AppKitToolbarItem<AppKitToolbarItem.Events> {
  splitView: AppKitSplitView
  dividerIndex: number
}

declare class AppKitTrackingSeparatorToolbarItem {
  /** `initWithItemIdentifier:`. */
  constructor(identifier: string)

  static trackingSeparatorToolbarItemWithIdentifier(
    identifier: string,
    splitView: AppKitSplitView,
    dividerIndex: number
  ): AppKitTrackingSeparatorToolbarItem
}

export = AppKitTrackingSeparatorToolbarItem
