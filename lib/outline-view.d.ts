import AppKitTableColumn = require('./table-column')
import AppKitTableView = require('./table-view')
import AppKitView = require('./view')

/** A table of rows that can expand into children, as an `NSOutlineView`. Items are not stored: `dataSource` is asked about each item as it is shown, and `viewForTableColumn` for the view of each cell. An item can be any value, and `null` stands for the root. */
interface AppKitOutlineView<
  M extends Record<keyof M, unknown[]> = AppKitOutlineView.Events
> extends AppKitTableView<M> {
  /** The `NSOutlineViewDataSource`, or `null` for an outline without items. */
  dataSource: AppKitOutlineView.DataSource | null

  /** The answer to `outlineView:viewForTableColumn:item:`. */
  viewForTableColumn: ((column: AppKitTableColumn, item: unknown) => AppKitView | null) | null

  reloadData(): this

  indentationPerLevel: number

  indentationMarkerFollowsCell: boolean

  autoresizesOutlineColumn: boolean

  autosaveExpandedItems: boolean

  stronglyReferencesItems: boolean

  outlineTableColumn: AppKitTableColumn | null

  expandItem(item: unknown, children?: boolean): this

  collapseItem(item: unknown, children?: boolean): this

  isItemExpanded(item: unknown): boolean

  reloadItem(item: unknown, children?: boolean): this

  levelForItem(item: unknown): number

  rowForItem(item: unknown): number

  itemAtRow(row: number): unknown

  parentForItem(item: unknown): unknown
}

declare class AppKitOutlineView<M extends Record<keyof M, unknown[]> = AppKitOutlineView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)
}

declare namespace AppKitOutlineView {
  /** An item is any value, and `null` stands for the root. */
  export interface DataSource {
    /** `outlineView:numberOfChildrenOfItem:`. */
    numberOfChildrenOfItem?(item: unknown): number

    /** `outlineView:child:ofItem:`. Return any value to stand for the child. */
    child?(index: number, item: unknown): unknown

    /** `outlineView:isItemExpandable:`. */
    isItemExpandable?(item: unknown): boolean
  }

  export interface Events {
    selectionDidChange: []
    itemDidExpand: []
    itemDidCollapse: []
    click: []
    doubleClick: []
  }
}

export = AppKitOutlineView
