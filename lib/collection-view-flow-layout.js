const binding = require('../binding')
const scratch = require('./scratch')
const AppKitCollectionViewLayout = require('./collection-view-layout')

module.exports = exports = class AppKitCollectionViewFlowLayout extends AppKitCollectionViewLayout {
  _init() {
    return binding.collectionViewFlowLayoutInit()
  }

  get itemSize() {
    binding.collectionViewFlowLayoutItemSizeInto(this._tag, scratch.buffer, 0)

    return { width: scratch[0], height: scratch[1] }
  }

  set itemSize(itemSize) {
    const { width, height } = itemSize

    binding.collectionViewFlowLayoutItemSize(this._tag, width, height)
  }

  get estimatedItemSize() {
    binding.collectionViewFlowLayoutEstimatedItemSizeInto(this._tag, scratch.buffer, 0)

    return { width: scratch[0], height: scratch[1] }
  }

  set estimatedItemSize(estimatedItemSize) {
    const { width, height } = estimatedItemSize

    binding.collectionViewFlowLayoutEstimatedItemSize(this._tag, width, height)
  }

  get minimumLineSpacing() {
    return binding.collectionViewFlowLayoutMinimumLineSpacing(this._tag)
  }

  set minimumLineSpacing(minimumLineSpacing) {
    binding.collectionViewFlowLayoutMinimumLineSpacing(this._tag, minimumLineSpacing)
  }

  get minimumInteritemSpacing() {
    return binding.collectionViewFlowLayoutMinimumInteritemSpacing(this._tag)
  }

  set minimumInteritemSpacing(minimumInteritemSpacing) {
    binding.collectionViewFlowLayoutMinimumInteritemSpacing(this._tag, minimumInteritemSpacing)
  }

  get sectionInset() {
    binding.collectionViewFlowLayoutSectionInsetInto(this._tag, scratch.buffer, 0)

    return { top: scratch[0], left: scratch[1], bottom: scratch[2], right: scratch[3] }
  }

  set sectionInset(sectionInset) {
    const { top, left, bottom, right } = sectionInset

    binding.collectionViewFlowLayoutSectionInset(this._tag, top, left, bottom, right)
  }

  get scrollDirection() {
    return binding.collectionViewFlowLayoutScrollDirection(this._tag)
  }

  set scrollDirection(scrollDirection) {
    binding.collectionViewFlowLayoutScrollDirection(this._tag, scrollDirection)
  }

  get headerReferenceSize() {
    binding.collectionViewFlowLayoutHeaderReferenceSizeInto(this._tag, scratch.buffer, 0)

    return { width: scratch[0], height: scratch[1] }
  }

  set headerReferenceSize(headerReferenceSize) {
    const { width, height } = headerReferenceSize

    binding.collectionViewFlowLayoutHeaderReferenceSize(this._tag, width, height)
  }

  get footerReferenceSize() {
    binding.collectionViewFlowLayoutFooterReferenceSizeInto(this._tag, scratch.buffer, 0)

    return { width: scratch[0], height: scratch[1] }
  }

  set footerReferenceSize(footerReferenceSize) {
    const { width, height } = footerReferenceSize

    binding.collectionViewFlowLayoutFooterReferenceSize(this._tag, width, height)
  }

  get sectionHeadersPinToVisibleBounds() {
    return binding.collectionViewFlowLayoutSectionHeadersPinToVisibleBounds(this._tag)
  }

  set sectionHeadersPinToVisibleBounds(sectionHeadersPinToVisibleBounds) {
    binding.collectionViewFlowLayoutSectionHeadersPinToVisibleBounds(
      this._tag,
      sectionHeadersPinToVisibleBounds
    )
  }

  get sectionFootersPinToVisibleBounds() {
    return binding.collectionViewFlowLayoutSectionFootersPinToVisibleBounds(this._tag)
  }

  set sectionFootersPinToVisibleBounds(sectionFootersPinToVisibleBounds) {
    binding.collectionViewFlowLayoutSectionFootersPinToVisibleBounds(
      this._tag,
      sectionFootersPinToVisibleBounds
    )
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitCollectionViewFlowLayout }
    }
  }
}
