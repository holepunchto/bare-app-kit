const binding = require('../binding')
const { adopt } = require('./handle')
const retain = require('./retain')
const wrap = require('./wrap')
const AppKitSplitView = require('./split-view')
const AppKitToolbarItem = require('./toolbar-item')

module.exports = exports = class AppKitTrackingSeparatorToolbarItem extends AppKitToolbarItem {
  // `initWithItemIdentifier:`.
  _init(identifier) {
    this._splitView = null

    return binding.trackingSeparatorToolbarItemInit(identifier)
  }

  static trackingSeparatorToolbarItemWithIdentifier(identifier, splitView, dividerIndex) {
    const item = wrap(
      AppKitTrackingSeparatorToolbarItem,
      binding.trackingSeparatorToolbarItemWithIdentifier(identifier, adopt(splitView), dividerIndex)
    )

    // AppKit holds the split view weakly.
    item._splitView = splitView

    return item
  }

  get splitView() {
    return retain(
      this,
      '_splitView',
      AppKitSplitView,
      binding.trackingSeparatorToolbarItemSplitView(this._tag)
    )
  }

  set splitView(splitView) {
    binding.trackingSeparatorToolbarItemSplitView(this._tag, adopt(splitView))

    this._splitView = splitView
  }

  get dividerIndex() {
    return binding.trackingSeparatorToolbarItemDividerIndex(this._tag)
  }

  set dividerIndex(dividerIndex) {
    binding.trackingSeparatorToolbarItemDividerIndex(this._tag, dividerIndex)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTrackingSeparatorToolbarItem },

      splitView: this.splitView,
      dividerIndex: this.dividerIndex
    }
  }
}
