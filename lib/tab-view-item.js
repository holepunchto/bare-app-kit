const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const observe = require('./events')
const retain = require('./retain')
const wrap = require('./wrap')
const { WRAP } = wrap
const EventEmitter = require('bare-events')
const AppKitView = require('./view')
const AppKitImage = require('./image')

module.exports = exports = class AppKitTabViewItem extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

    this._view = null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)

    observe(this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  _init() {
    return binding.tabViewItemInit()
  }

  get label() {
    return binding.tabViewItemLabel(this._tag)
  }

  set label(label) {
    binding.tabViewItemLabel(this._tag, label)
  }

  get toolTip() {
    return binding.tabViewItemToolTip(this._tag)
  }

  set toolTip(toolTip) {
    binding.tabViewItemToolTip(this._tag, toolTip)
  }

  get view() {
    return retain(this, '_view', AppKitView, binding.tabViewItemView(this._tag))
  }

  set view(view) {
    binding.tabViewItemView(this._tag, adopt(view))

    this._view = view
  }

  get image() {
    return wrap(AppKitImage, binding.tabViewItemImage(this._tag))
  }

  set image(image) {
    binding.tabViewItemImage(this._tag, adopt(image))
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTabViewItem }
    }
  }
}
