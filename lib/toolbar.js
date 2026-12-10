const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const observe = require('./events')
const wrap = require('./wrap')
const { WRAP } = wrap
const EventEmitter = require('bare-events')
const AppKitToolbarItem = require('./toolbar-item')

module.exports = exports = class AppKitToolbar extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)

    observe(this)
  }

  _newListener(name) {
    observe.added(this, name)
  }

  _removeListener(name) {
    observe.removed(this, name)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  // `initWithIdentifier:`.
  _init(identifier) {
    return binding.toolbarInit(identifier, this)
  }

  get items() {
    return binding.toolbarItems(this._tag).map((tag) => wrap(AppKitToolbarItem, tag))
  }

  // Only JavaScript keeps the delegate answers, so the toolbar asks its
  // wrapper for them.
  get itemForItemIdentifier() {
    return this._itemForItemIdentifier ?? null
  }

  set itemForItemIdentifier(answer) {
    this._itemForItemIdentifier = answer
  }

  get allowedItemIdentifiers() {
    return this._allowedItemIdentifiers ?? null
  }

  set allowedItemIdentifiers(answer) {
    this._allowedItemIdentifiers = answer
  }

  get defaultItemIdentifiers() {
    return this._defaultItemIdentifiers ?? null
  }

  set defaultItemIdentifiers(answer) {
    this._defaultItemIdentifiers = answer
  }

  _itemforitemidentifier(identifier, willBeInserted) {
    const answer = this.itemForItemIdentifier

    return answer === null ? null : adopt(answer(identifier, willBeInserted))
  }

  _alloweditemidentifiers() {
    return identifiers(this.allowedItemIdentifiers)
  }

  _defaultitemidentifiers() {
    return identifiers(this.defaultItemIdentifiers)
  }

  get identifier() {
    return binding.toolbarIdentifier(this._tag)
  }

  get displayMode() {
    return binding.toolbarDisplayMode(this._tag)
  }

  set displayMode(displayMode) {
    binding.toolbarDisplayMode(this._tag, displayMode)
  }

  get selectedItemIdentifier() {
    return binding.toolbarSelectedItemIdentifier(this._tag)
  }

  set selectedItemIdentifier(selectedItemIdentifier) {
    binding.toolbarSelectedItemIdentifier(this._tag, selectedItemIdentifier)
  }

  get centeredItemIdentifiers() {
    return binding.toolbarCenteredItemIdentifiers(this._tag)
  }

  set centeredItemIdentifiers(centeredItemIdentifiers) {
    binding.toolbarSetCenteredItemIdentifiers(this._tag, centeredItemIdentifiers)
  }

  get visible() {
    return binding.toolbarVisible(this._tag)
  }

  set visible(visible) {
    binding.toolbarVisible(this._tag, visible)
  }

  get allowsUserCustomization() {
    return binding.toolbarAllowsUserCustomization(this._tag)
  }

  set allowsUserCustomization(allowsUserCustomization) {
    binding.toolbarAllowsUserCustomization(this._tag, allowsUserCustomization)
  }

  get allowsExtensionItems() {
    return binding.toolbarAllowsExtensionItems(this._tag)
  }

  set allowsExtensionItems(allowsExtensionItems) {
    binding.toolbarAllowsExtensionItems(this._tag, allowsExtensionItems)
  }

  get autosavesConfiguration() {
    return binding.toolbarAutosavesConfiguration(this._tag)
  }

  set autosavesConfiguration(autosavesConfiguration) {
    binding.toolbarAutosavesConfiguration(this._tag, autosavesConfiguration)
  }

  get customizationPaletteIsRunning() {
    return binding.toolbarCustomizationPaletteIsRunning(this._tag)
  }

  insertItemWithItemIdentifier(identifier, index) {
    binding.toolbarInsertItemWithItemIdentifier(this._tag, identifier, index)
    return this
  }

  removeItemAtIndex(index) {
    binding.toolbarRemoveItemAtIndex(this._tag, index)
    return this
  }

  runCustomizationPalette() {
    binding.toolbarRunCustomizationPalette(this._tag)
    return this
  }

  validateVisibleItems() {
    binding.toolbarValidateVisibleItems(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitToolbar }
    }
  }

  _onwilladditem() {
    this.emit('willAddItem')
  }

  _ondidremoveitem() {
    this.emit('didRemoveItem')
  }
}

exports.DisplayMode = {
  Default: binding.TOOLBAR_DISPLAY_MODE_DEFAULT,
  IconAndLabel: binding.TOOLBAR_DISPLAY_MODE_ICON_AND_LABEL,
  IconOnly: binding.TOOLBAR_DISPLAY_MODE_ICON_ONLY,
  LabelOnly: binding.TOOLBAR_DISPLAY_MODE_LABEL_ONLY
}

exports._events = {
  willAddItem: binding.TOOLBAR_EVENT_WILL_ADD_ITEM,
  didRemoveItem: binding.TOOLBAR_EVENT_DID_REMOVE_ITEM
}

function identifiers(answer) {
  if (answer === null) return []

  const result = answer()

  if (!Array.isArray(result)) throw new TypeError('Item identifiers must be an array')

  return result
}
