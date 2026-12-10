const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const observe = require('./events')
const EventEmitter = require('bare-events')

module.exports = exports = class AppKitParagraphStyle extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)

    observe(this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  _init() {
    return binding.paragraphStyleInit()
  }

  get alignment() {
    return binding.paragraphStyleAlignment(this._tag)
  }

  set alignment(alignment) {
    binding.paragraphStyleAlignment(this._tag, alignment)
  }

  get lineSpacing() {
    return binding.paragraphStyleLineSpacing(this._tag)
  }

  set lineSpacing(lineSpacing) {
    binding.paragraphStyleLineSpacing(this._tag, lineSpacing)
  }

  get paragraphSpacing() {
    return binding.paragraphStyleParagraphSpacing(this._tag)
  }

  set paragraphSpacing(paragraphSpacing) {
    binding.paragraphStyleParagraphSpacing(this._tag, paragraphSpacing)
  }

  get paragraphSpacingBefore() {
    return binding.paragraphStyleParagraphSpacingBefore(this._tag)
  }

  set paragraphSpacingBefore(paragraphSpacingBefore) {
    binding.paragraphStyleParagraphSpacingBefore(this._tag, paragraphSpacingBefore)
  }

  get firstLineHeadIndent() {
    return binding.paragraphStyleFirstLineHeadIndent(this._tag)
  }

  set firstLineHeadIndent(firstLineHeadIndent) {
    binding.paragraphStyleFirstLineHeadIndent(this._tag, firstLineHeadIndent)
  }

  get headIndent() {
    return binding.paragraphStyleHeadIndent(this._tag)
  }

  set headIndent(headIndent) {
    binding.paragraphStyleHeadIndent(this._tag, headIndent)
  }

  get tailIndent() {
    return binding.paragraphStyleTailIndent(this._tag)
  }

  set tailIndent(tailIndent) {
    binding.paragraphStyleTailIndent(this._tag, tailIndent)
  }

  get lineHeightMultiple() {
    return binding.paragraphStyleLineHeightMultiple(this._tag)
  }

  set lineHeightMultiple(lineHeightMultiple) {
    binding.paragraphStyleLineHeightMultiple(this._tag, lineHeightMultiple)
  }

  get minimumLineHeight() {
    return binding.paragraphStyleMinimumLineHeight(this._tag)
  }

  set minimumLineHeight(minimumLineHeight) {
    binding.paragraphStyleMinimumLineHeight(this._tag, minimumLineHeight)
  }

  get maximumLineHeight() {
    return binding.paragraphStyleMaximumLineHeight(this._tag)
  }

  set maximumLineHeight(maximumLineHeight) {
    binding.paragraphStyleMaximumLineHeight(this._tag, maximumLineHeight)
  }

  get defaultTabInterval() {
    return binding.paragraphStyleDefaultTabInterval(this._tag)
  }

  set defaultTabInterval(defaultTabInterval) {
    binding.paragraphStyleDefaultTabInterval(this._tag, defaultTabInterval)
  }

  get hyphenationFactor() {
    return binding.paragraphStyleHyphenationFactor(this._tag)
  }

  set hyphenationFactor(hyphenationFactor) {
    binding.paragraphStyleHyphenationFactor(this._tag, hyphenationFactor)
  }

  get lineBreakMode() {
    return binding.paragraphStyleLineBreakMode(this._tag)
  }

  set lineBreakMode(lineBreakMode) {
    binding.paragraphStyleLineBreakMode(this._tag, lineBreakMode)
  }

  get baseWritingDirection() {
    return binding.paragraphStyleBaseWritingDirection(this._tag)
  }

  set baseWritingDirection(baseWritingDirection) {
    binding.paragraphStyleBaseWritingDirection(this._tag, baseWritingDirection)
  }

  get allowsDefaultTighteningForTruncation() {
    return binding.paragraphStyleAllowsDefaultTighteningForTruncation(this._tag)
  }

  set allowsDefaultTighteningForTruncation(allowsDefaultTighteningForTruncation) {
    binding.paragraphStyleAllowsDefaultTighteningForTruncation(
      this._tag,
      allowsDefaultTighteningForTruncation
    )
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitParagraphStyle }
    }
  }
}
