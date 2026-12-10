import { Wrapper } from 'bare-foundation-registry'
import AppKitView = require('./view')

/** A stack view, as an `NSStackView`. */
interface AppKitStackView extends AppKitView<AppKitView.Events> {
  /** A `UserInterfaceLayoutOrientation` constant. */
  orientation: number

  /** A `LayoutConstraint.LayoutAttribute` constant. */
  alignment: number

  /** A `Distribution` constant. */
  distribution: number

  spacing: number

  get edgeInsets(): { top: number; left: number; bottom: number; right: number }
  set edgeInsets(value: { top: number; left: number; bottom: number; right: number })

  detachesHiddenViews: boolean

  setVisibilityPriority(priority: number, view: Wrapper): this

  setCustomSpacing(spacing: number, view: Wrapper): this

  readonly arrangedSubviews: AppKitView[]

  addArrangedSubview(view: Wrapper): this

  insertArrangedSubview(view: Wrapper, index: number): this

  removeArrangedSubview(view: Wrapper): this

  removeView(view: Wrapper): this
}

declare class AppKitStackView {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Distribution: {
    readonly GravityAreas: number
    readonly Fill: number
    readonly FillEqually: number
    readonly FillProportionally: number
    readonly EqualSpacing: number
    readonly EqualCentering: number
  }

  static readonly VisibilityPriority: {
    readonly MustHold: number
    readonly DetachOnlyIfNecessary: number
    readonly NotVisible: number
  }
}

export = AppKitStackView
