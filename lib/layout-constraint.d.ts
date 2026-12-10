import { tag, handle, Handle } from 'bare-foundation-registry'

/** A layout constraint, as an `NSLayoutConstraint`. */
interface AppKitLayoutConstraint {
  active: boolean

  constant: number

  /** A `LayoutPriority` constant. */
  priority: number

  identifier: string | null

  readonly multiplier: number

  /** A `LayoutRelation` constant. */
  readonly relation: number

  readonly firstAttribute: number

  readonly secondAttribute: number

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitLayoutConstraint {
  protected constructor()

  static activateConstraints(constraints: AppKitLayoutConstraint[]): void

  static deactivateConstraints(constraints: AppKitLayoutConstraint[]): void

  static readonly LayoutRelation: {
    readonly LessThanOrEqual: number
    readonly Equal: number
    readonly GreaterThanOrEqual: number
  }

  static readonly LayoutPriority: {
    readonly Required: number
    readonly DefaultHigh: number
    readonly DragThatCanResizeWindow: number
    readonly WindowSizeStayPut: number
    readonly DragThatCannotResizeWindow: number
    readonly DefaultLow: number
    readonly FittingSizeCompression: number
  }

  static readonly LayoutAttribute: {
    readonly Leading: number
    readonly Trailing: number
    readonly Top: number
    readonly Bottom: number
    readonly CenterX: number
    readonly CenterY: number
    readonly FirstBaseline: number
    readonly Width: number
    readonly Height: number
  }
}

export = AppKitLayoutConstraint
