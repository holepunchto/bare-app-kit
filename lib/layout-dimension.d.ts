import AppKitLayoutAnchor = require('./layout-anchor')
import AppKitLayoutConstraint = require('./layout-constraint')

/** The width or height anchor of a view, as an `NSLayoutDimension`. */
interface AppKitLayoutDimension extends AppKitLayoutAnchor {
  constraintEqualToConstant(constant: number): AppKitLayoutConstraint

  constraintGreaterThanOrEqualToConstant(constant: number): AppKitLayoutConstraint

  constraintLessThanOrEqualToConstant(constant: number): AppKitLayoutConstraint

  constraintEqualToAnchorMultiplier(
    anchor: AppKitLayoutDimension,
    multiplier: number,
    constant?: number
  ): AppKitLayoutConstraint

  constraintGreaterThanOrEqualToAnchorMultiplier(
    anchor: AppKitLayoutDimension,
    multiplier: number,
    constant?: number
  ): AppKitLayoutConstraint

  constraintLessThanOrEqualToAnchorMultiplier(
    anchor: AppKitLayoutDimension,
    multiplier: number,
    constant?: number
  ): AppKitLayoutConstraint
}

declare class AppKitLayoutDimension {
  protected constructor()
}

export = AppKitLayoutDimension
