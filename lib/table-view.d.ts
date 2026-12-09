import { Wrapper } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitTableColumn = require('./table-column')
import AppKitView = require('./view')

/** A table, as an `NSTableView`. Rows are not stored: `dataSource` is asked for them, and `viewForTableColumn` for the view of each cell as it is shown. Call `reloadData()` after the data changes. */
interface AppKitTableView<
  M extends Record<keyof M, unknown[]> = AppKitTableView.Events
> extends AppKitView<M> {
  /** The `NSTableViewDataSource`, or `null` for a table without rows. Setting it reloads the table. */
  dataSource: AppKitTableView.DataSource | null

  /**
   * The answer to `tableView:viewForTableColumn:row:`. A view only reports its events while
   * something keeps it, so keep the views a table shows.
   */
  viewForTableColumn: ((column: AppKitTableColumn, row: number) => AppKitView | null) | null

  readonly numberOfRows: number

  readonly tableColumns: AppKitTableColumn[]

  addTableColumn(column: Wrapper): this

  removeTableColumn(column: Wrapper): this

  reloadData(): this

  rowHeight: number

  get intercellSpacing(): AppKitView.Size
  set intercellSpacing(value: { width: number; height: number })

  usesAlternatingRowBackgroundColors: boolean

  usesAutomaticRowHeights: boolean

  allowsMultipleSelection: boolean

  allowsEmptySelection: boolean

  allowsColumnReordering: boolean

  allowsColumnResizing: boolean

  allowsColumnSelection: boolean

  /** A `Style` constant. */
  style: number

  gridStyleMask: number

  /** A `RowSizeStyle` constant. */
  rowSizeStyle: number

  /** A `ColumnAutoresizingStyle` constant. */
  columnAutoresizingStyle: number

  backgroundColor: AppKitColor

  gridColor: AppKitColor

  headerView: AppKitView | null

  readonly numberOfColumns: number

  readonly selectedRow: number

  readonly selectedColumn: number

  readonly clickedRow: number

  readonly clickedColumn: number

  readonly numberOfSelectedRows: number

  moveColumn(column: number, index: number): this

  readonly selectedRowIndexes: number[]

  selectRowIndexes(indexes: number[], byExtendingSelection: boolean): this

  deselectRow(row: number): this

  deselectAll(): this

  selectAll(): this

  isRowSelected(row: number): boolean

  scrollRowToVisible(row: number): this

  reloadDataForRowIndexes(rowIndexes: number[], columnIndexes: number[]): this

  sizeToFit(): this

  sizeLastColumnToFit(): this
}

declare class AppKitTableView<M extends Record<keyof M, unknown[]> = AppKitTableView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Style: {
    readonly Automatic: number
    readonly FullWidth: number
    readonly Inset: number
    readonly SourceList: number
    readonly Plain: number
  }

  static readonly GridLineStyle: {
    readonly GridNone: number
    readonly SolidVerticalGridLineMask: number
    readonly SolidHorizontalGridLineMask: number
    readonly DashedHorizontalGridLineMask: number
  }

  static readonly RowSizeStyle: {
    readonly Default: number
    readonly Custom: number
    readonly Small: number
    readonly Medium: number
    readonly Large: number
  }

  static readonly ColumnAutoresizingStyle: {
    readonly NoColumnAutoresizing: number
    readonly UniformColumnAutoresizingStyle: number
    readonly SequentialColumnAutoresizingStyle: number
    readonly ReverseSequentialColumnAutoresizingStyle: number
    readonly LastColumnOnlyAutoresizingStyle: number
    readonly FirstColumnOnlyAutoresizingStyle: number
  }
}

declare namespace AppKitTableView {
  export interface DataSource {
    /** `numberOfRowsInTableView:`. */
    numberOfRows?(): number
  }

  export interface Events {
    selectionDidChange: []
    click: []
    doubleClick: []
  }
}

export = AppKitTableView
