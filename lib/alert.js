const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const retain = require('./retain')
const wrap = require('./wrap')
const { WRAP } = wrap
const AppKitImage = require('./image')
const AppKitView = require('./view')
const AppKitButton = require('./button')
const AppKitWindow = require('./window')

module.exports = exports = class AppKitAlert {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._accessoryView = null
    this._suppressionButton = null
    this._window = null
    this._retained = new Set()

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  _init() {
    return binding.alertInit()
  }

  get messageText() {
    return binding.alertMessageText(this._tag)
  }

  set messageText(messageText) {
    binding.alertMessageText(this._tag, messageText)
  }

  get informativeText() {
    return binding.alertInformativeText(this._tag)
  }

  set informativeText(informativeText) {
    binding.alertInformativeText(this._tag, informativeText)
  }

  get alertStyle() {
    return binding.alertAlertStyle(this._tag)
  }

  set alertStyle(alertStyle) {
    binding.alertAlertStyle(this._tag, alertStyle)
  }

  get showsHelp() {
    return binding.alertShowsHelp(this._tag)
  }

  set showsHelp(showsHelp) {
    binding.alertShowsHelp(this._tag, showsHelp)
  }

  get showsSuppressionButton() {
    return binding.alertShowsSuppressionButton(this._tag)
  }

  set showsSuppressionButton(showsSuppressionButton) {
    binding.alertShowsSuppressionButton(this._tag, showsSuppressionButton)
  }

  get helpAnchor() {
    return binding.alertHelpAnchor(this._tag)
  }

  set helpAnchor(helpAnchor) {
    binding.alertHelpAnchor(this._tag, helpAnchor)
  }

  get icon() {
    return wrap(AppKitImage, binding.alertIcon(this._tag))
  }

  set icon(icon) {
    binding.alertIcon(this._tag, adopt(icon))
  }

  get accessoryView() {
    return retain(this, '_accessoryView', AppKitView, binding.alertAccessoryView(this._tag))
  }

  set accessoryView(accessoryView) {
    binding.alertAccessoryView(this._tag, adopt(accessoryView))

    this._accessoryView = accessoryView
  }

  get suppressionButton() {
    return retain(
      this,
      '_suppressionButton',
      AppKitButton,
      binding.alertSuppressionButton(this._tag)
    )
  }

  get window() {
    return retain(this, '_window', AppKitWindow, binding.alertWindow(this._tag))
  }

  runModal() {
    return binding.alertRunModal(this._tag)
  }

  beginSheetModalForWindow(sheetWindow) {
    const { promise, resolve } = Promise.withResolvers()

    binding.alertBeginSheetModalForWindow(this._tag, adopt(sheetWindow), resolve)

    return promise
  }

  get buttons() {
    return binding.alertButtons(this._tag).map((tag) => wrap(AppKitButton, tag))
  }

  addButtonWithTitle(title) {
    const button = wrap(AppKitButton, binding.alertAddButtonWithTitle(this._tag, title))

    this._retained.add(button)

    return button
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitAlert }
    }
  }
}

exports.Style = {
  Warning: binding.ALERT_STYLE_WARNING,
  Informational: binding.ALERT_STYLE_INFORMATIONAL,
  Critical: binding.ALERT_STYLE_CRITICAL
}
