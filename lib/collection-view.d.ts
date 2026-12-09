import AppKitCollectionViewLayout = require('./collection-view-layout')
import AppKitCollectionViewItem = require('./collection-view-item')
import AppKitView = require('./view')

/** A grid of items, as an `NSCollectionView`. Items are not stored: `dataSource` is asked for them as they are shown. */
interface AppKitCollectionView<
  M extends Record<keyof M, unknown[]> = AppKitCollectionView.Events
> extends AppKitView<M> {
  /** The `NSCollectionViewDataSource`, or `null` for a view without items. Setting it reloads the view. */
  dataSource: AppKitCollectionView.DataSource | null

  readonly numberOfSections: number

  reloadData(): this

  collectionViewLayout: AppKitCollectionViewLayout | null

  backgroundView: AppKitView | null

  selectable: boolean

  allowsEmptySelection: boolean

  allowsMultipleSelection: boolean

  backgroundViewScrollsWithContent: boolean

  selectionIndexPaths: AppKitCollectionView.IndexPath[]

  deselectAll(): this

  selectItemsAtIndexPaths(
    indexPaths: AppKitCollectionView.IndexPath[],
    scrollPosition: number
  ): this

  scrollToItemsAtIndexPaths(
    indexPaths: AppKitCollectionView.IndexPath[],
    scrollPosition: number
  ): this

  itemAtIndexPath(indexPath: AppKitCollectionView.IndexPath): AppKitCollectionViewItem | null

  numberOfItemsInSection(section: number): number
}

declare class AppKitCollectionView<
  M extends Record<keyof M, unknown[]> = AppKitCollectionView.Events
> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly SCROLL_POSITION: {
    readonly NONE: number
    readonly TOP: number
    readonly CENTERED_VERTICALLY: number
    readonly BOTTOM: number
    readonly LEFT: number
    readonly CENTERED_HORIZONTALLY: number
    readonly RIGHT: number
  }

  static readonly SCROLL_DIRECTION: {
    readonly VERTICAL: number
    readonly HORIZONTAL: number
  }
}

declare namespace AppKitCollectionView {
  /** An `NSIndexPath` as `[section, item]`. */
  export type IndexPath = [section: number, item: number]

  export interface DataSource {
    /** `numberOfSectionsInCollectionView:`. Without it there is one section. */
    numberOfSections?(): number

    /** `collectionView:numberOfItemsInSection:`. */
    numberOfItemsInSection?(section: number): number

    /**
     * `collectionView:itemForRepresentedObjectAtIndexPath:`. An item only reports its events while
     * something keeps it, so keep the items a view shows.
     */
    itemForRepresentedObjectAtIndexPath?(
      indexPath: AppKitCollectionView.IndexPath
    ): AppKitCollectionViewItem | null
  }

  export interface Events {
    didSelectItemsAtIndexPaths: [indexPaths: AppKitCollectionView.IndexPath[]]
    didDeselectItemsAtIndexPaths: [indexPaths: AppKitCollectionView.IndexPath[]]
  }
}

export = AppKitCollectionView
