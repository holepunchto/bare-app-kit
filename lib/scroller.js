const binding = require('../binding')
const AppKitControl = require('./control')
const frame = require('./frame')

module.exports = exports = class AppKitScroller extends AppKitControl {
  static _events = {}

  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.scrollerInit(x, y, width, height)
  }

  static get preferredScrollerStyle() {
    return binding.scrollerPreferredScrollerStyle()
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitScroller }
    }
  }
}

exports.Style = {
  Legacy: binding.SCROLL_VIEW_SCROLLER_STYLE_LEGACY,
  Overlay: binding.SCROLL_VIEW_SCROLLER_STYLE_OVERLAY
}
