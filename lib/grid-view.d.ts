import AppKitGridCell = require('./grid-cell')
import AppKitGridColumn = require('./grid-column')
import AppKitGridRow = require('./grid-row')
import AppKitView = require('./view')

/** A grid view, as an `NSGridView`. */
interface AppKitGridView extends AppKitView<AppKitView.Events> {
  readonly numberOfRows: number

  readonly numberOfColumns: number

  rowSpacing: number

  columnSpacing: number

  xPlacement: number

  yPlacement: number

  /** A `GridRow.Alignment` constant. */
  rowAlignment: number

  addRowWithViews(views: AppKitView[]): AppKitGridRow | null

  insertRowAtIndex(index: number, views: AppKitView[]): AppKitGridRow | null

  removeRowAtIndex(index: number): this

  addColumnWithViews(views: AppKitView[]): AppKitGridColumn | null

  insertColumnAtIndex(index: number, views: AppKitView[]): AppKitGridColumn | null

  removeColumnAtIndex(index: number): this

  rowAtIndex(index: number): AppKitGridRow | null

  columnAtIndex(index: number): AppKitGridColumn | null

  cellAtColumnIndex(column: number, row: number): AppKitGridCell | null

  mergeCellsInHorizontalRange(
    horizontalLocation: number,
    horizontalLength: number,
    verticalLocation: number,
    verticalLength: number
  ): this
}

declare class AppKitGridView {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)
}

export = AppKitGridView
