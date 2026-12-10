const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const observe = require('./events')
const EventEmitter = require('bare-events')

module.exports = exports = class AppKitTableColumn extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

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

  // `initWithIdentifier:`.
  _init(identifier) {
    return binding.tableColumnInit(identifier)
  }

  get identifier() {
    return binding.tableColumnIdentifier(this._tag)
  }

  get title() {
    return binding.tableColumnTitle(this._tag)
  }

  set title(title) {
    binding.tableColumnTitle(this._tag, title)
  }

  get width() {
    return binding.tableColumnWidth(this._tag)
  }

  set width(width) {
    binding.tableColumnWidth(this._tag, width)
  }

  get minWidth() {
    return binding.tableColumnMinWidth(this._tag)
  }

  set minWidth(minWidth) {
    binding.tableColumnMinWidth(this._tag, minWidth)
  }

  get maxWidth() {
    return binding.tableColumnMaxWidth(this._tag)
  }

  set maxWidth(maxWidth) {
    binding.tableColumnMaxWidth(this._tag, maxWidth)
  }

  get resizingMask() {
    return binding.tableColumnResizingMask(this._tag)
  }

  set resizingMask(resizingMask) {
    binding.tableColumnResizingMask(this._tag, resizingMask)
  }

  get editable() {
    return binding.tableColumnEditable(this._tag)
  }

  set editable(editable) {
    binding.tableColumnEditable(this._tag, editable)
  }

  get hidden() {
    return binding.tableColumnHidden(this._tag)
  }

  set hidden(hidden) {
    binding.tableColumnHidden(this._tag, hidden)
  }

  sizeToFit() {
    binding.tableColumnSizeToFit(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTableColumn }
    }
  }
}

exports.ResizingOptions = {
  NoResizing: binding.TABLE_COLUMN_RESIZING_NONE,
  AutoresizingMask: binding.TABLE_COLUMN_RESIZING_AUTORESIZING,
  UserResizingMask: binding.TABLE_COLUMN_RESIZING_USER_RESIZING
}
