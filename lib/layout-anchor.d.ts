import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitLayoutConstraint = require('./layout-constraint')

/** A layout anchor, as an `NSLayoutAnchor`. */
interface AppKitLayoutAnchor {
  constraintEqualToAnchor(anchor: AppKitLayoutAnchor): AppKitLayoutConstraint

  constraintEqualToAnchorConstant(
    anchor: AppKitLayoutAnchor,
    constant: number
  ): AppKitLayoutConstraint

  constraintGreaterThanOrEqualToAnchor(anchor: AppKitLayoutAnchor): AppKitLayoutConstraint

  constraintGreaterThanOrEqualToAnchorConstant(
    anchor: AppKitLayoutAnchor,
    constant: number
  ): AppKitLayoutConstraint

  constraintLessThanOrEqualToAnchor(anchor: AppKitLayoutAnchor): AppKitLayoutConstraint

  constraintLessThanOrEqualToAnchorConstant(
    anchor: AppKitLayoutAnchor,
    constant: number
  ): AppKitLayoutConstraint

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitLayoutAnchor {
  protected constructor()
}

export = AppKitLayoutAnchor
