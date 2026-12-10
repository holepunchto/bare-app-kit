const binding = require('../binding')
const { toURL } = require('./url')
const wrap = require('./wrap')
const AppKitSavePanel = require('./save-panel')

module.exports = exports = class AppKitOpenPanel extends AppKitSavePanel {
  // `init`.
  _init(...args) {
    if (args.length !== 0) throw new TypeError(`Expected nothing, got ${args.length} arguments`)

    return binding.openPanelInit()
  }

  static openPanel() {
    return wrap(AppKitOpenPanel, binding.openPanelOpenPanel())
  }

  get URLs() {
    return binding.openPanelUrls(this._tag).map(toURL)
  }

  get canChooseFiles() {
    return binding.openPanelCanChooseFiles(this._tag)
  }

  set canChooseFiles(canChooseFiles) {
    binding.openPanelCanChooseFiles(this._tag, canChooseFiles)
  }

  get canChooseDirectories() {
    return binding.openPanelCanChooseDirectories(this._tag)
  }

  set canChooseDirectories(canChooseDirectories) {
    binding.openPanelCanChooseDirectories(this._tag, canChooseDirectories)
  }

  get allowsMultipleSelection() {
    return binding.openPanelAllowsMultipleSelection(this._tag)
  }

  set allowsMultipleSelection(allowsMultipleSelection) {
    binding.openPanelAllowsMultipleSelection(this._tag, allowsMultipleSelection)
  }

  get resolvesAliases() {
    return binding.openPanelResolvesAliases(this._tag)
  }

  set resolvesAliases(resolvesAliases) {
    binding.openPanelResolvesAliases(this._tag, resolvesAliases)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitOpenPanel }
    }
  }
}
