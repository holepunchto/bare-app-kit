import AppKitView = require('./view')

/** A visual effect view, as an `NSVisualEffectView`. */
interface AppKitVisualEffectView extends AppKitView<AppKitView.Events> {
  /** A `VisualEffectMaterial` constant. */
  material: number

  /** A `VisualEffectBlendingMode` constant. */
  blendingMode: number

  /** A `VisualEffectState` constant. */
  state: number

  emphasized: boolean
}

declare class AppKitVisualEffectView {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly VisualEffectMaterial: {
    readonly Titlebar: number
    readonly Selection: number
    readonly Menu: number
    readonly Popover: number
    readonly Sidebar: number
    readonly HeaderView: number
    readonly Sheet: number
    readonly WindowBackground: number
    readonly HUDWindow: number
    readonly FullScreenUI: number
    readonly ToolTip: number
    readonly ContentBackground: number
    readonly UnderWindowBackground: number
    readonly UnderPageBackground: number
  }

  static readonly VisualEffectBlendingMode: {
    readonly BehindWindow: number
    readonly WithinWindow: number
  }

  static readonly VisualEffectState: {
    readonly FollowsWindowActiveState: number
    readonly Active: number
    readonly Inactive: number
  }
}

export = AppKitVisualEffectView
