const binding = require('../binding')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const AppKitLayoutAnchor = require('./layout-anchor')
const AppKitLayoutConstraint = require('./layout-constraint')

module.exports = exports = class AppKitLayoutDimension extends AppKitLayoutAnchor {
  constraintEqualToConstant(constant) {
    return wrap(AppKitLayoutConstraint, binding.layoutDimensionEqualToConstant(this._tag, constant))
  }

  constraintGreaterThanOrEqualToConstant(constant) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutDimensionGreaterThanOrEqualToConstant(this._tag, constant)
    )
  }

  constraintLessThanOrEqualToConstant(constant) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutDimensionLessThanOrEqualToConstant(this._tag, constant)
    )
  }

  constraintEqualToAnchorMultiplier(anchor, multiplier, constant = 0) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutDimensionEqualToAnchorMultiplier(this._tag, adopt(anchor), multiplier, constant)
    )
  }

  constraintGreaterThanOrEqualToAnchorMultiplier(anchor, multiplier, constant = 0) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutDimensionGreaterThanOrEqualToAnchorMultiplier(
        this._tag,
        adopt(anchor),
        multiplier,
        constant
      )
    )
  }

  constraintLessThanOrEqualToAnchorMultiplier(anchor, multiplier, constant = 0) {
    return wrap(
      AppKitLayoutConstraint,
      binding.layoutDimensionLessThanOrEqualToAnchorMultiplier(
        this._tag,
        adopt(anchor),
        multiplier,
        constant
      )
    )
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitLayoutDimension }
    }
  }
}
