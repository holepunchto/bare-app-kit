const binding = require('../binding')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const AppKitAttributedString = require('./attributed-string')
const AppKitCell = require('./cell')
const AppKitFont = require('./font')
const AppKitText = require('./text')
const AppKitView = require('./view')

module.exports = exports = class AppKitControl extends AppKitView {
  get cell() {
    return wrap(AppKitCell, binding.controlCell(this._tag))
  }

  set cell(cell) {
    binding.controlCell(this._tag, adopt(cell))
  }

  constructor(...args) {
    super(...args)

    if (new.target === AppKitControl) {
      throw new TypeError('Control cannot be instantiated directly')
    }
  }

  currentEditor() {
    return wrap(AppKitText, binding.controlCurrentEditor(this._tag))
  }

  get enabled() {
    return binding.controlEnabled(this._tag)
  }

  set enabled(enabled) {
    binding.controlEnabled(this._tag, enabled)
  }

  get continuous() {
    return binding.controlContinuous(this._tag)
  }

  set continuous(continuous) {
    binding.controlContinuous(this._tag, continuous)
  }

  get ignoresMultiClick() {
    return binding.controlIgnoresMultiClick(this._tag)
  }

  set ignoresMultiClick(ignoresMultiClick) {
    binding.controlIgnoresMultiClick(this._tag, ignoresMultiClick)
  }

  get highlighted() {
    return binding.controlHighlighted(this._tag)
  }

  set highlighted(highlighted) {
    binding.controlHighlighted(this._tag, highlighted)
  }

  get refusesFirstResponder() {
    return binding.controlRefusesFirstResponder(this._tag)
  }

  set refusesFirstResponder(refusesFirstResponder) {
    binding.controlRefusesFirstResponder(this._tag, refusesFirstResponder)
  }

  get tag() {
    return binding.controlTag(this._tag)
  }

  set tag(tag) {
    binding.controlTag(this._tag, tag)
  }

  get controlSize() {
    return binding.controlSize(this._tag)
  }

  set controlSize(controlSize) {
    binding.controlSize(this._tag, controlSize)
  }

  get stringValue() {
    return binding.controlStringValue(this._tag)
  }

  set stringValue(value) {
    binding.controlStringValue(this._tag, value)
  }

  get attributedStringValue() {
    return wrap(AppKitAttributedString, binding.controlAttributedStringValue(this._tag))
  }

  set attributedStringValue(value) {
    binding.controlAttributedStringValue(this._tag, adopt(value))
  }

  get intValue() {
    return binding.controlIntValue(this._tag)
  }

  set intValue(value) {
    binding.controlIntValue(this._tag, value)
  }

  get integerValue() {
    return binding.controlIntegerValue(this._tag)
  }

  set integerValue(value) {
    binding.controlIntegerValue(this._tag, value)
  }

  get floatValue() {
    return binding.controlFloatValue(this._tag)
  }

  set floatValue(value) {
    binding.controlFloatValue(this._tag, value)
  }

  get doubleValue() {
    return binding.controlDoubleValue(this._tag)
  }

  set doubleValue(value) {
    binding.controlDoubleValue(this._tag, value)
  }

  sizeToFit() {
    binding.controlSizeToFit(this._tag)
    return this
  }

  sizeThatFits(width, height) {
    return binding.controlSizeThatFits(this._tag, width, height)
  }

  performClick() {
    binding.controlPerformClick(this._tag)
    return this
  }

  get font() {
    return wrap(AppKitFont, binding.controlFont(this._tag))
  }

  set font(font) {
    binding.controlFont(this._tag, adopt(font))
  }

  get alignment() {
    return binding.controlAlignment(this._tag)
  }

  set alignment(alignment) {
    binding.controlAlignment(this._tag, alignment)
  }

  get lineBreakMode() {
    return binding.controlLineBreakMode(this._tag)
  }

  set lineBreakMode(lineBreakMode) {
    binding.controlLineBreakMode(this._tag, lineBreakMode)
  }

  get usesSingleLineMode() {
    return binding.controlUsesSingleLineMode(this._tag)
  }

  set usesSingleLineMode(usesSingleLineMode) {
    binding.controlUsesSingleLineMode(this._tag, usesSingleLineMode)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitControl }
    }
  }
}

exports.SIZE = {
  REGULAR: binding.CONTROL_SIZE_REGULAR,
  SMALL: binding.CONTROL_SIZE_SMALL,
  MINI: binding.CONTROL_SIZE_MINI,
  LARGE: binding.CONTROL_SIZE_LARGE
}

exports.STATE_VALUE = {
  MIXED: binding.CONTROL_STATE_MIXED,
  OFF: binding.CONTROL_STATE_OFF,
  ON: binding.CONTROL_STATE_ON
}

exports.CELL_IMAGE_POSITION = {
  NO_IMAGE: binding.BUTTON_IMAGE_POSITION_NO_IMAGE,
  IMAGE_ONLY: binding.BUTTON_IMAGE_POSITION_IMAGE_ONLY,
  IMAGE_LEFT: binding.BUTTON_IMAGE_POSITION_IMAGE_LEFT,
  IMAGE_RIGHT: binding.BUTTON_IMAGE_POSITION_IMAGE_RIGHT,
  IMAGE_BELOW: binding.BUTTON_IMAGE_POSITION_IMAGE_BELOW,
  IMAGE_ABOVE: binding.BUTTON_IMAGE_POSITION_IMAGE_ABOVE,
  IMAGE_OVERLAPS: binding.BUTTON_IMAGE_POSITION_IMAGE_OVERLAPS,
  IMAGE_LEADING: binding.BUTTON_IMAGE_POSITION_IMAGE_LEADING,
  IMAGE_TRAILING: binding.BUTTON_IMAGE_POSITION_IMAGE_TRAILING
}
