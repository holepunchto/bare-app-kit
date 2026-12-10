const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const { WRAP } = wrap
const AppKitLayoutConstraint = require('./layout-constraint')

module.exports = exports = class AppKitLayoutAnchor {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  constraintEqualToAnchor(anchor) {
    return this.constraintEqualToAnchorConstant(anchor, 0)
  }

  constraintEqualToAnchorConstant(anchor, constant) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutAnchorEqualTo(this._tag, adopt(anchor), constant)
    )
  }

  constraintGreaterThanOrEqualToAnchor(anchor) {
    return this.constraintGreaterThanOrEqualToAnchorConstant(anchor, 0)
  }

  constraintGreaterThanOrEqualToAnchorConstant(anchor, constant) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutAnchorGreaterThanOrEqualTo(this._tag, adopt(anchor), constant)
    )
  }

  constraintLessThanOrEqualToAnchor(anchor) {
    return this.constraintLessThanOrEqualToAnchorConstant(anchor, 0)
  }

  constraintLessThanOrEqualToAnchorConstant(anchor, constant) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutAnchorLessThanOrEqualTo(this._tag, adopt(anchor), constant)
    )
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitLayoutAnchor }
    }
  }
}
