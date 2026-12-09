const binding = require('../binding')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const AppKitToolbarItem = require('./toolbar-item')

module.exports = exports = class AppKitToolbarItemGroup extends AppKitToolbarItem {
  // `initWithItemIdentifier:`.
  _init(identifier) {
    return binding.toolbarItemGroupInit(identifier)
  }

  get selectionMode() {
    return binding.toolbarItemGroupSelectionMode(this._tag)
  }

  set selectionMode(selectionMode) {
    binding.toolbarItemGroupSelectionMode(this._tag, selectionMode)
  }

  get controlRepresentation() {
    return binding.toolbarItemGroupControlRepresentation(this._tag)
  }

  set controlRepresentation(controlRepresentation) {
    binding.toolbarItemGroupControlRepresentation(this._tag, controlRepresentation)
  }

  get selectedIndex() {
    return binding.toolbarItemGroupSelectedIndex(this._tag)
  }

  set selectedIndex(selectedIndex) {
    binding.toolbarItemGroupSelectedIndex(this._tag, selectedIndex)
  }

  get subitems() {
    return binding.toolbarItemGroupSubitems(this._tag).map((tag) => wrap(AppKitToolbarItem, tag))
  }

  // The items keep their wrappers, so their events keep firing.
  set subitems(subitems) {
    binding.toolbarItemGroupSetSubitems(this._tag, subitems.map(adopt))

    this._subitems = subitems.slice()
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitToolbarItemGroup }
    }
  }
}

exports.SELECTION_MODE = {
  SELECT_ONE: binding.TOOLBAR_ITEM_GROUP_SELECTION_MODE_SELECT_ONE,
  SELECT_ANY: binding.TOOLBAR_ITEM_GROUP_SELECTION_MODE_SELECT_ANY,
  MOMENTARY: binding.TOOLBAR_ITEM_GROUP_SELECTION_MODE_MOMENTARY
}

exports.CONTROL_REPRESENTATION = {
  AUTOMATIC: binding.TOOLBAR_ITEM_GROUP_CONTROL_REPRESENTATION_AUTOMATIC,
  EXPANDED: binding.TOOLBAR_ITEM_GROUP_CONTROL_REPRESENTATION_EXPANDED,
  COLLAPSED: binding.TOOLBAR_ITEM_GROUP_CONTROL_REPRESENTATION_COLLAPSED
}
