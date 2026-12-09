import AppKitCollectionViewLayout = require('./collection-view-layout')

/** A collection view flow layout, as an `NSCollectionViewFlowLayout`. */
interface AppKitCollectionViewFlowLayout extends AppKitCollectionViewLayout {
  get itemSize(): { width: number; height: number }
  set itemSize(value: { width: number; height: number })

  get estimatedItemSize(): { width: number; height: number }
  set estimatedItemSize(value: { width: number; height: number })

  minimumLineSpacing: number

  minimumInteritemSpacing: number

  get sectionInset(): { top: number; left: number; bottom: number; right: number }
  set sectionInset(value: { top: number; left: number; bottom: number; right: number })

  /** A `CollectionView.SCROLL_DIRECTION` constant. */
  scrollDirection: number

  get headerReferenceSize(): { width: number; height: number }
  set headerReferenceSize(value: { width: number; height: number })

  get footerReferenceSize(): { width: number; height: number }
  set footerReferenceSize(value: { width: number; height: number })

  sectionHeadersPinToVisibleBounds: boolean

  sectionFootersPinToVisibleBounds: boolean
}

declare class AppKitCollectionViewFlowLayout {
  constructor()
}

export = AppKitCollectionViewFlowLayout
