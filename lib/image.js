const binding = require('../binding')
const registry = require('bare-foundation-registry')
const scratch = require('./scratch')
const wrap = require('./wrap')
const { WRAP } = wrap
const { validateNoNullBytes } = require('./validate')

module.exports = exports = class AppKitImage {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  // `initWithSize:`.
  _init(width, height) {
    return binding.imageWithSize(width, height)
  }

  static initWithContentsOfFile(path) {
    validateNoNullBytes(path, 'path')

    return wrap(AppKitImage, binding.imageWithContentsOfFile(path))
  }

  static imageNamed(name) {
    return wrap(AppKitImage, binding.imageNamed(name))
  }

  static imageWithSystemSymbolNameAccessibilityDescription(name, description) {
    return wrap(AppKitImage, binding.imageWithSystemSymbolName(name, description))
  }

  get size() {
    binding.imageSizeInto(this._tag, scratch.buffer, 0)

    return { width: scratch[0], height: scratch[1] }
  }

  set size(size) {
    const { width, height } = size

    binding.imageSize(this._tag, width, height)
  }

  get template() {
    return binding.imageTemplate(this._tag)
  }

  set template(template) {
    binding.imageTemplate(this._tag, template)
  }

  name() {
    return binding.imageName(this._tag)
  }

  setName(name) {
    return binding.imageSetName(this._tag, name)
  }

  get valid() {
    return binding.imageValid(this._tag)
  }

  get cacheMode() {
    return binding.imageCacheMode(this._tag)
  }

  set cacheMode(cacheMode) {
    binding.imageCacheMode(this._tag, cacheMode)
  }

  get resizingMode() {
    return binding.imageResizingMode(this._tag)
  }

  set resizingMode(resizingMode) {
    binding.imageResizingMode(this._tag, resizingMode)
  }

  get alignmentRect() {
    binding.imageAlignmentRectInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  set alignmentRect(alignmentRect) {
    const { x, y, width, height } = alignmentRect

    binding.imageAlignmentRect(this._tag, x, y, width, height)
  }

  get matchesOnMultipleResolution() {
    return binding.imageMatchesOnMultipleResolution(this._tag)
  }

  set matchesOnMultipleResolution(matchesOnMultipleResolution) {
    binding.imageMatchesOnMultipleResolution(this._tag, matchesOnMultipleResolution)
  }

  get prefersColorMatch() {
    return binding.imagePrefersColorMatch(this._tag)
  }

  set prefersColorMatch(prefersColorMatch) {
    binding.imagePrefersColorMatch(this._tag, prefersColorMatch)
  }

  lockFocus() {
    binding.imageLockFocus(this._tag)
    return this
  }

  unlockFocus() {
    binding.imageUnlockFocus(this._tag)
    return this
  }

  drawInRect(x, y, width, height) {
    binding.imageDrawInRect(this._tag, x, y, width, height)
    return this
  }

  drawAtPoint(x, y, fromX, fromY, fromWidth, fromHeight, operation, fraction) {
    binding.imageDrawAtPoint(
      this._tag,
      x,
      y,
      fromX,
      fromY,
      fromWidth,
      fromHeight,
      operation,
      fraction
    )
    return this
  }

  get TIFFRepresentation() {
    return binding.imageTiffRepresentation(this._tag)
  }

  recommendedLayerContentsScale(scale) {
    return binding.imageRecommendedLayerContentsScale(this._tag, scale)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitImage }
    }
  }
}
