const registry = require('bare-foundation-registry')
const binding = require('../binding')
const { answer: answers } = require('./events')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const FoundationAttributedString = require('bare-foundation/attributed-string')
const AppKitColor = require('./color')
const AppKitControl = require('./control')
const frame = require('./frame')

module.exports = exports = class AppKitTextField extends AppKitControl {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.textFieldInit(x, y, width, height, this)
  }

  get shouldChangeTextInRange() {
    return this._shouldChangeTextInRange ?? null
  }

  set shouldChangeTextInRange(answer) {
    this._shouldChangeTextInRange = answer

    answers(this, 'shouldChangeTextInRange', answer !== null)
  }

  _shouldchangetext(location, length, string) {
    return this._shouldChangeTextInRange(location, length, string)
  }

  get placeholderString() {
    return binding.textFieldPlaceholderString(this._tag)
  }

  set placeholderString(placeholderString) {
    binding.textFieldPlaceholderString(this._tag, placeholderString)
  }

  get placeholderAttributedString() {
    return registry.wrap(
      binding,
      binding.textFieldPlaceholderAttributedString(this._tag),
      FoundationAttributedString
    )
  }

  set placeholderAttributedString(placeholderAttributedString) {
    binding.textFieldPlaceholderAttributedString(this._tag, adopt(placeholderAttributedString))
  }

  get textColor() {
    return wrap(AppKitColor, binding.textFieldTextColor(this._tag))
  }

  set textColor(textColor) {
    binding.textFieldTextColor(this._tag, adopt(textColor))
  }

  get backgroundColor() {
    return wrap(AppKitColor, binding.textFieldBackgroundColor(this._tag))
  }

  set backgroundColor(backgroundColor) {
    binding.textFieldBackgroundColor(this._tag, adopt(backgroundColor))
  }

  get bordered() {
    return binding.textFieldBordered(this._tag)
  }

  set bordered(bordered) {
    binding.textFieldBordered(this._tag, bordered)
  }

  get bezeled() {
    return binding.textFieldBezeled(this._tag)
  }

  set bezeled(bezeled) {
    binding.textFieldBezeled(this._tag, bezeled)
  }

  get editable() {
    return binding.textFieldEditable(this._tag)
  }

  set editable(editable) {
    binding.textFieldEditable(this._tag, editable)
  }

  get selectable() {
    return binding.textFieldSelectable(this._tag)
  }

  set selectable(selectable) {
    binding.textFieldSelectable(this._tag, selectable)
  }

  get drawsBackground() {
    return binding.textFieldDrawsBackground(this._tag)
  }

  set drawsBackground(drawsBackground) {
    binding.textFieldDrawsBackground(this._tag, drawsBackground)
  }

  get bezelStyle() {
    return binding.textFieldBezelStyle(this._tag)
  }

  set bezelStyle(bezelStyle) {
    binding.textFieldBezelStyle(this._tag, bezelStyle)
  }

  get maximumNumberOfLines() {
    return binding.textFieldMaximumNumberOfLines(this._tag)
  }

  set maximumNumberOfLines(maximumNumberOfLines) {
    binding.textFieldMaximumNumberOfLines(this._tag, maximumNumberOfLines)
  }

  get preferredMaxLayoutWidth() {
    return binding.textFieldPreferredMaxLayoutWidth(this._tag)
  }

  set preferredMaxLayoutWidth(preferredMaxLayoutWidth) {
    binding.textFieldPreferredMaxLayoutWidth(this._tag, preferredMaxLayoutWidth)
  }

  selectText() {
    binding.textFieldSelectText(this._tag)
    return this
  }

  _onviewwilldraw() {
    this.emit('viewWillDraw')
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTextField }
    }
  }

  _onchange() {
    this.emit('change')
  }

  _oninput() {
    this.emit('didChange')
  }

  _onbeginediting() {
    this.emit('didBeginEditing')
  }

  _onendediting() {
    this.emit('didEndEditing')
  }

  _ondidchangeselection() {
    this.emit('didChangeSelection')
  }

  _onbecomefirstresponder() {
    this.emit('becomeFirstResponder')
  }

  _onresignfirstresponder() {
    this.emit('resignFirstResponder')
  }
}

exports._events = {
  change: binding.TEXT_FIELD_EVENT_CHANGE,
  didChange: binding.TEXT_FIELD_EVENT_DID_CHANGE,
  didBeginEditing: binding.TEXT_FIELD_EVENT_DID_BEGIN_EDITING,
  didEndEditing: binding.TEXT_FIELD_EVENT_DID_END_EDITING,
  becomeFirstResponder: binding.TEXT_FIELD_EVENT_BECOME_FIRST_RESPONDER,
  resignFirstResponder: binding.TEXT_FIELD_EVENT_RESIGN_FIRST_RESPONDER,
  didChangeSelection: binding.TEXT_FIELD_EVENT_DID_CHANGE_SELECTION,
  viewWillDraw: binding.TEXT_FIELD_EVENT_WILL_DRAW
}

exports._answers = {
  shouldChangeTextInRange: binding.TEXT_FIELD_EVENT_SHOULD_CHANGE_TEXT
}

exports.BezelStyle = {
  SquareBezel: binding.TEXT_FIELD_BEZEL_STYLE_SQUARE,
  RoundedBezel: binding.TEXT_FIELD_BEZEL_STYLE_ROUNDED
}
