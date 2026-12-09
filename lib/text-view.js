const registry = require('bare-foundation-registry')
const binding = require('../binding')
const { answer: answers } = require('./events')
const { adopt } = require('./handle')
const scratch = require('./scratch')
const wrap = require('./wrap')
const FoundationMutableAttributedString = require('bare-foundation/mutable-attributed-string')
const AppKitColor = require('./color')
const AppKitText = require('./text')
const AppKitTextContainer = require('./text-container')
const frame = require('./frame')

module.exports = exports = class AppKitTextView extends AppKitText {
  // `init`, `initWithFrame:` and `initWithFrame:textContainer:`.
  _init(...args) {
    if (args.length !== 5) {
      const [x, y, width, height] = frame(args)

      return binding.textViewInit(x, y, width, height, this)
    }

    const [x, y, width, height, textContainer] = args

    return binding.textViewInit(
      x,
      y,
      width,
      height,
      this,
      textContainer === null ? null : adopt(textContainer)
    )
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

  get textContainer() {
    return wrap(AppKitTextContainer, binding.textViewTextContainer(this._tag))
  }

  set textContainer(textContainer) {
    binding.textViewTextContainer(this._tag, adopt(textContainer))
  }

  get textContainerInset() {
    binding.textViewTextContainerInsetInto(this._tag, scratch.buffer, 0)

    return { width: scratch[0], height: scratch[1] }
  }

  set textContainerInset(textContainerInset) {
    const { width, height } = textContainerInset

    binding.textViewTextContainerInset(this._tag, width, height)
  }

  get insertionPointColor() {
    return wrap(AppKitColor, binding.textViewInsertionPointColor(this._tag))
  }

  set insertionPointColor(insertionPointColor) {
    binding.textViewInsertionPointColor(this._tag, adopt(insertionPointColor))
  }

  get allowsUndo() {
    return binding.textViewAllowsUndo(this._tag)
  }

  set allowsUndo(allowsUndo) {
    binding.textViewAllowsUndo(this._tag, allowsUndo)
  }

  get allowsImageEditing() {
    return binding.textViewAllowsImageEditing(this._tag)
  }

  set allowsImageEditing(allowsImageEditing) {
    binding.textViewAllowsImageEditing(this._tag, allowsImageEditing)
  }

  get allowsDocumentBackgroundColorChange() {
    return binding.textViewAllowsDocumentBackgroundColorChange(this._tag)
  }

  set allowsDocumentBackgroundColorChange(allowsDocumentBackgroundColorChange) {
    binding.textViewAllowsDocumentBackgroundColorChange(
      this._tag,
      allowsDocumentBackgroundColorChange
    )
  }

  get displaysLinkToolTips() {
    return binding.textViewDisplaysLinkToolTips(this._tag)
  }

  set displaysLinkToolTips(displaysLinkToolTips) {
    binding.textViewDisplaysLinkToolTips(this._tag, displaysLinkToolTips)
  }

  get usesFindBar() {
    return binding.textViewUsesFindBar(this._tag)
  }

  set usesFindBar(usesFindBar) {
    binding.textViewUsesFindBar(this._tag, usesFindBar)
  }

  get usesFindPanel() {
    return binding.textViewUsesFindPanel(this._tag)
  }

  set usesFindPanel(usesFindPanel) {
    binding.textViewUsesFindPanel(this._tag, usesFindPanel)
  }

  get usesRuler() {
    return binding.textViewUsesRuler(this._tag)
  }

  set usesRuler(usesRuler) {
    binding.textViewUsesRuler(this._tag, usesRuler)
  }

  get usesInspectorBar() {
    return binding.textViewUsesInspectorBar(this._tag)
  }

  set usesInspectorBar(usesInspectorBar) {
    binding.textViewUsesInspectorBar(this._tag, usesInspectorBar)
  }

  get incrementalSearchingEnabled() {
    return binding.textViewIncrementalSearchingEnabled(this._tag)
  }

  set incrementalSearchingEnabled(incrementalSearchingEnabled) {
    binding.textViewIncrementalSearchingEnabled(this._tag, incrementalSearchingEnabled)
  }

  get continuousSpellCheckingEnabled() {
    return binding.textViewContinuousSpellCheckingEnabled(this._tag)
  }

  set continuousSpellCheckingEnabled(continuousSpellCheckingEnabled) {
    binding.textViewContinuousSpellCheckingEnabled(this._tag, continuousSpellCheckingEnabled)
  }

  get grammarCheckingEnabled() {
    return binding.textViewGrammarCheckingEnabled(this._tag)
  }

  set grammarCheckingEnabled(grammarCheckingEnabled) {
    binding.textViewGrammarCheckingEnabled(this._tag, grammarCheckingEnabled)
  }

  get automaticSpellingCorrectionEnabled() {
    return binding.textViewAutomaticSpellingCorrectionEnabled(this._tag)
  }

  set automaticSpellingCorrectionEnabled(automaticSpellingCorrectionEnabled) {
    binding.textViewAutomaticSpellingCorrectionEnabled(
      this._tag,
      automaticSpellingCorrectionEnabled
    )
  }

  get automaticQuoteSubstitutionEnabled() {
    return binding.textViewAutomaticQuoteSubstitutionEnabled(this._tag)
  }

  set automaticQuoteSubstitutionEnabled(automaticQuoteSubstitutionEnabled) {
    binding.textViewAutomaticQuoteSubstitutionEnabled(this._tag, automaticQuoteSubstitutionEnabled)
  }

  get automaticDashSubstitutionEnabled() {
    return binding.textViewAutomaticDashSubstitutionEnabled(this._tag)
  }

  set automaticDashSubstitutionEnabled(automaticDashSubstitutionEnabled) {
    binding.textViewAutomaticDashSubstitutionEnabled(this._tag, automaticDashSubstitutionEnabled)
  }

  get automaticTextReplacementEnabled() {
    return binding.textViewAutomaticTextReplacementEnabled(this._tag)
  }

  set automaticTextReplacementEnabled(automaticTextReplacementEnabled) {
    binding.textViewAutomaticTextReplacementEnabled(this._tag, automaticTextReplacementEnabled)
  }

  get automaticLinkDetectionEnabled() {
    return binding.textViewAutomaticLinkDetectionEnabled(this._tag)
  }

  set automaticLinkDetectionEnabled(automaticLinkDetectionEnabled) {
    binding.textViewAutomaticLinkDetectionEnabled(this._tag, automaticLinkDetectionEnabled)
  }

  get smartInsertDeleteEnabled() {
    return binding.textViewSmartInsertDeleteEnabled(this._tag)
  }

  set smartInsertDeleteEnabled(smartInsertDeleteEnabled) {
    binding.textViewSmartInsertDeleteEnabled(this._tag, smartInsertDeleteEnabled)
  }

  insertText(string, location, length) {
    binding.textViewInsertText(this._tag, string, location, length)
    return this
  }

  get textStorage() {
    return registry.wrap(
      binding,
      binding.textViewTextStorage(this._tag),
      FoundationMutableAttributedString
    )
  }

  scrollRangeToVisible(location, length) {
    binding.textViewScrollRangeToVisible(this._tag, location, length)
    return this
  }

  didChangeText() {
    binding.textViewDidChangeText(this._tag)
    return this
  }

  alignLeft() {
    binding.textViewAlignLeft(this._tag)
    return this
  }

  alignCenter() {
    binding.textViewAlignCenter(this._tag)
    return this
  }

  alignRight() {
    binding.textViewAlignRight(this._tag)
    return this
  }

  checkTextInDocument() {
    binding.textViewCheckTextInDocument(this._tag)
    return this
  }

  _onviewwilldraw() {
    this.emit('viewWillDraw')
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTextView }
    }
  }

  _onchange() {
    this.emit('didChange')
  }

  _onbeginediting() {
    this.emit('didBeginEditing')
  }

  _onendediting() {
    this.emit('didEndEditing')
  }

  _onselectionchange() {
    this.emit('didChangeSelection')
  }

  _onbecomefirstresponder() {
    this.emit('becomeFirstResponder')
  }
}

exports._events = {
  didChange: binding.TEXT_VIEW_EVENT_DID_CHANGE,
  didBeginEditing: binding.TEXT_VIEW_EVENT_DID_BEGIN_EDITING,
  didEndEditing: binding.TEXT_VIEW_EVENT_DID_END_EDITING,
  didChangeSelection: binding.TEXT_VIEW_EVENT_DID_CHANGE_SELECTION,
  becomeFirstResponder: binding.TEXT_VIEW_EVENT_BECOME_FIRST_RESPONDER,
  viewWillDraw: binding.TEXT_VIEW_EVENT_WILL_DRAW
}

exports._answers = {
  shouldChangeTextInRange: binding.TEXT_VIEW_EVENT_SHOULD_CHANGE_TEXT
}
