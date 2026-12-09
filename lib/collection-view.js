const binding = require('../binding')
const { adopt } = require('./handle')
const retain = require('./retain')
const wrap = require('./wrap')
const AppKitCollectionViewLayout = require('./collection-view-layout')
const AppKitCollectionViewItem = require('./collection-view-item')
const AppKitView = require('./view')
const frame = require('./frame')

module.exports = exports = class AppKitCollectionView extends AppKitView {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    this._collectionViewLayout = null
    this._backgroundView = null

    return binding.collectionViewInit(x, y, width, height, this)
  }

  get dataSource() {
    return this._dataSource ?? null
  }

  // AppKit reloads a collection view whose data source changes.
  set dataSource(dataSource) {
    this._dataSource = dataSource

    this.reloadData()
  }

  get numberOfSections() {
    return binding.collectionViewNumberOfSections(this._tag)
  }

  reloadData() {
    binding.collectionViewReloadData(this._tag)
    return this
  }

  get collectionViewLayout() {
    return retain(
      this,
      '_collectionViewLayout',
      AppKitCollectionViewLayout,
      binding.collectionViewCollectionViewLayout(this._tag)
    )
  }

  set collectionViewLayout(collectionViewLayout) {
    binding.collectionViewCollectionViewLayout(this._tag, adopt(collectionViewLayout))

    this._collectionViewLayout = collectionViewLayout
  }

  get backgroundView() {
    return retain(
      this,
      '_backgroundView',
      AppKitView,
      binding.collectionViewBackgroundView(this._tag)
    )
  }

  set backgroundView(backgroundView) {
    binding.collectionViewBackgroundView(this._tag, adopt(backgroundView))

    this._backgroundView = backgroundView
  }

  get selectable() {
    return binding.collectionViewSelectable(this._tag)
  }

  set selectable(selectable) {
    binding.collectionViewSelectable(this._tag, selectable)
  }

  get allowsEmptySelection() {
    return binding.collectionViewAllowsEmptySelection(this._tag)
  }

  set allowsEmptySelection(allowsEmptySelection) {
    binding.collectionViewAllowsEmptySelection(this._tag, allowsEmptySelection)
  }

  get allowsMultipleSelection() {
    return binding.collectionViewAllowsMultipleSelection(this._tag)
  }

  set allowsMultipleSelection(allowsMultipleSelection) {
    binding.collectionViewAllowsMultipleSelection(this._tag, allowsMultipleSelection)
  }

  get backgroundViewScrollsWithContent() {
    return binding.collectionViewBackgroundViewScrollsWithContent(this._tag)
  }

  set backgroundViewScrollsWithContent(backgroundViewScrollsWithContent) {
    binding.collectionViewBackgroundViewScrollsWithContent(
      this._tag,
      backgroundViewScrollsWithContent
    )
  }

  get selectionIndexPaths() {
    return binding.collectionViewSelectionIndexPaths(this._tag)
  }

  set selectionIndexPaths(selectionIndexPaths) {
    binding.collectionViewSelectionIndexPaths(this._tag, selectionIndexPaths)
  }

  deselectAll() {
    binding.collectionViewDeselectAll(this._tag)
    return this
  }

  selectItemsAtIndexPaths(indexPaths, scrollPosition) {
    binding.collectionViewSelectItemsAtIndexPaths(this._tag, indexPaths, scrollPosition)
    return this
  }

  scrollToItemsAtIndexPaths(indexPaths, scrollPosition) {
    binding.collectionViewScrollToItemsAtIndexPaths(this._tag, indexPaths, scrollPosition)
    return this
  }

  itemAtIndexPath(indexPath) {
    return wrap(
      AppKitCollectionViewItem,
      binding.collectionViewItemAtIndexPath(this._tag, indexPath)
    )
  }

  numberOfItemsInSection(section) {
    return binding.collectionViewNumberOfItemsInSection(this._tag, section)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitCollectionView }
    }
  }

  // AppKit assumes one section when a data source does not say.
  _numberofsections() {
    const dataSource = this.dataSource

    if (dataSource === null) return 0

    return dataSource.numberOfSections ? dataSource.numberOfSections() : 1
  }

  _numberofitemsinsection(section) {
    const dataSource = this.dataSource

    if (dataSource === null || !dataSource.numberOfItemsInSection) return 0

    return dataSource.numberOfItemsInSection(section)
  }

  _itemforrepresentedobjectatindexpath(indexPath) {
    const dataSource = this.dataSource

    if (dataSource === null || !dataSource.itemForRepresentedObjectAtIndexPath) return null

    return adopt(dataSource.itemForRepresentedObjectAtIndexPath(indexPath))
  }

  _ondidselectitems(indexPaths) {
    this.emit('didSelectItemsAtIndexPaths', indexPaths)
  }

  _ondiddeselectitems(indexPaths) {
    this.emit('didDeselectItemsAtIndexPaths', indexPaths)
  }
}

exports.SCROLL_POSITION = {
  NONE: binding.COLLECTION_VIEW_SCROLL_POSITION_NONE,
  TOP: binding.COLLECTION_VIEW_SCROLL_POSITION_TOP,
  CENTERED_VERTICALLY: binding.COLLECTION_VIEW_SCROLL_POSITION_CENTERED_VERTICALLY,
  BOTTOM: binding.COLLECTION_VIEW_SCROLL_POSITION_BOTTOM,
  LEFT: binding.COLLECTION_VIEW_SCROLL_POSITION_LEFT,
  CENTERED_HORIZONTALLY: binding.COLLECTION_VIEW_SCROLL_POSITION_CENTERED_HORIZONTALLY,
  RIGHT: binding.COLLECTION_VIEW_SCROLL_POSITION_RIGHT
}

exports._events = {
  didSelectItemsAtIndexPaths: binding.COLLECTION_VIEW_EVENT_DID_SELECT_ITEMS,
  didDeselectItemsAtIndexPaths: binding.COLLECTION_VIEW_EVENT_DID_DESELECT_ITEMS
}

exports.SCROLL_DIRECTION = {
  VERTICAL: binding.COLLECTION_VIEW_SCROLL_DIRECTION_VERTICAL,
  HORIZONTAL: binding.COLLECTION_VIEW_SCROLL_DIRECTION_HORIZONTAL
}
