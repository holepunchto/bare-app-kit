const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const retain = require('./retain')
const wrap = require('./wrap')
const AppKitPanel = require('./panel')
const AppKitView = require('./view')
const UniformTypeIdentifiersType = require('bare-uniform-type-identifiers/type')
const { toURL, fromURL } = require('./url')

module.exports = exports = class AppKitSavePanel extends AppKitPanel {
  constructor(...args) {
    super(...args)

    this._accessoryView = null
  }

  // `init`.
  _init(...args) {
    if (args.length !== 0) throw new TypeError(`Expected nothing, got ${args.length} arguments`)

    return binding.savePanelInit()
  }

  static savePanel() {
    return wrap(AppKitSavePanel, binding.savePanelSavePanel())
  }

  get URL() {
    return toURL(binding.savePanelUrl(this._tag))
  }

  get directoryURL() {
    return toURL(binding.savePanelDirectoryURL(this._tag))
  }

  set directoryURL(directoryURL) {
    binding.savePanelDirectoryURL(this._tag, fromURL(directoryURL))
  }

  get nameFieldStringValue() {
    return binding.savePanelNameFieldStringValue(this._tag)
  }

  set nameFieldStringValue(nameFieldStringValue) {
    binding.savePanelNameFieldStringValue(this._tag, nameFieldStringValue)
  }

  get nameFieldLabel() {
    return binding.savePanelNameFieldLabel(this._tag)
  }

  set nameFieldLabel(nameFieldLabel) {
    binding.savePanelNameFieldLabel(this._tag, nameFieldLabel)
  }

  get message() {
    return binding.savePanelMessage(this._tag)
  }

  set message(message) {
    binding.savePanelMessage(this._tag, message)
  }

  get prompt() {
    return binding.savePanelPrompt(this._tag)
  }

  set prompt(prompt) {
    binding.savePanelPrompt(this._tag, prompt)
  }

  get canCreateDirectories() {
    return binding.savePanelCanCreateDirectories(this._tag)
  }

  set canCreateDirectories(canCreateDirectories) {
    binding.savePanelCanCreateDirectories(this._tag, canCreateDirectories)
  }

  get canSelectHiddenExtension() {
    return binding.savePanelCanSelectHiddenExtension(this._tag)
  }

  set canSelectHiddenExtension(canSelectHiddenExtension) {
    binding.savePanelCanSelectHiddenExtension(this._tag, canSelectHiddenExtension)
  }

  get showsHiddenFiles() {
    return binding.savePanelShowsHiddenFiles(this._tag)
  }

  set showsHiddenFiles(showsHiddenFiles) {
    binding.savePanelShowsHiddenFiles(this._tag, showsHiddenFiles)
  }

  get showsTagField() {
    return binding.savePanelShowsTagField(this._tag)
  }

  set showsTagField(showsTagField) {
    binding.savePanelShowsTagField(this._tag, showsTagField)
  }

  get extensionHidden() {
    return binding.savePanelExtensionHidden(this._tag)
  }

  set extensionHidden(extensionHidden) {
    binding.savePanelExtensionHidden(this._tag, extensionHidden)
  }

  get treatsFilePackagesAsDirectories() {
    return binding.savePanelTreatsFilePackagesAsDirectories(this._tag)
  }

  set treatsFilePackagesAsDirectories(treatsFilePackagesAsDirectories) {
    binding.savePanelTreatsFilePackagesAsDirectories(this._tag, treatsFilePackagesAsDirectories)
  }

  get accessoryView() {
    return retain(this, '_accessoryView', AppKitView, binding.savePanelAccessoryView(this._tag))
  }

  set accessoryView(accessoryView) {
    binding.savePanelAccessoryView(this._tag, adopt(accessoryView))

    this._accessoryView = accessoryView
  }

  get allowedContentTypes() {
    return binding
      .savePanelAllowedContentTypes(this._tag)
      .map((tag) => registry.wrap(binding, tag, UniformTypeIdentifiersType))
  }

  set allowedContentTypes(allowedContentTypes) {
    binding.savePanelAllowedContentTypes(
      this._tag,
      allowedContentTypes.map((type) => adopt(type))
    )
  }

  runModal() {
    return binding.savePanelRunModal(this._tag)
  }

  ok() {
    binding.savePanelOk(this._tag)
    return this
  }

  cancel() {
    binding.savePanelCancel(this._tag)
    return this
  }

  validateVisibleColumns() {
    binding.savePanelValidateVisibleColumns(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitSavePanel }
    }
  }
}
