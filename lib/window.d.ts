import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import CoreAnimationDisplayLink = require('bare-core-animation/display-link')
import EventEmitter from 'bare-events'
import AppKitAppearance = require('./appearance')
import AppKitColor = require('./color')
import AppKitImage = require('./image')
import AppKitScreen = require('./screen')
import AppKitToolbar = require('./toolbar')
import AppKitView = require('./view')

/** A window, as an `NSWindow`. A window that is ordered in is kept alive until it closes. */
interface AppKitWindow<
  M extends Record<keyof M, unknown[]> = AppKitWindow.Events
> extends EventEmitter<M> {
  /**
   * `displayLinkWithTarget:selector:`. A display link that follows the display of this object.
   * Its target and selector are the `tick` event of the display link. Needs macOS 14.
   */
  displayLinkWithTarget(): CoreAnimationDisplayLink

  title: string

  subtitle: string

  representedFilename: string

  miniwindowTitle: string | null

  readonly frameAutosaveName: string | null

  get contentView(): AppKitView | null
  set contentView(value: Wrapper | null)

  get backgroundColor(): AppKitColor | null
  set backgroundColor(value: Wrapper | null)

  get miniwindowImage(): AppKitImage | null
  set miniwindowImage(value: Wrapper | null)

  get toolbar(): AppKitToolbar | null
  set toolbar(value: Wrapper | null)

  get appearance(): AppKitAppearance | null
  set appearance(value: Wrapper | null)

  readonly effectiveAppearance: AppKitAppearance | null

  get parentWindow(): AppKitWindow | null
  set parentWindow(value: Wrapper | null)

  readonly attachedSheet: AppKitWindow | null

  /** `StyleMask` flags combined with `|`. */
  styleMask: number

  /** A `Level` constant. */
  level: number

  /** A `CollectionBehavior` constant. */
  collectionBehavior: number

  /** An `AnimationBehavior` constant. */
  animationBehavior: number

  /** A `TitleVisibility` constant. */
  titleVisibility: number

  /** A `ToolbarStyle` constant. */
  toolbarStyle: number

  /** A `TitlebarSeparatorStyle` constant. */
  titlebarSeparatorStyle: number

  /** A `TabbingMode` constant. */
  tabbingMode: number

  readonly windowNumber: number

  titlebarAppearsTransparent: boolean

  excludedFromWindowsMenu: boolean

  documentEdited: boolean

  movable: boolean

  movableByWindowBackground: boolean

  hidesOnDeactivate: boolean

  canHide: boolean

  hasShadow: boolean

  opaque: boolean

  preservesContentDuringLiveResize: boolean

  allowsConcurrentViewDrawing: boolean

  viewsNeedDisplay: boolean

  get initialFirstResponder(): AppKitView | null
  set initialFirstResponder(value: Wrapper | null)

  autorecalculatesKeyViewLoop: boolean

  readonly worksWhenModal: boolean

  readonly visible: boolean

  readonly keyWindow: boolean

  readonly mainWindow: boolean

  readonly zoomed: boolean

  readonly miniaturized: boolean

  readonly inLiveResize: boolean

  readonly onActiveSpace: boolean

  readonly sheet: boolean

  readonly canBecomeKeyWindow: boolean

  readonly canBecomeMainWindow: boolean

  alphaValue: number

  readonly backingScaleFactor: number

  readonly screen: AppKitScreen | null

  readonly frame: AppKitView.Rect

  readonly contentLayoutRect: AppKitView.Rect

  get minSize(): AppKitView.Size
  set minSize(value: { width: number; height: number })

  get maxSize(): AppKitView.Size
  set maxSize(value: { width: number; height: number })

  get contentMinSize(): AppKitView.Size
  set contentMinSize(value: { width: number; height: number })

  get contentMaxSize(): AppKitView.Size
  set contentMaxSize(value: { width: number; height: number })

  get resizeIncrements(): AppKitView.Size
  set resizeIncrements(value: { width: number; height: number })

  get aspectRatio(): AppKitView.Size
  set aspectRatio(value: { width: number; height: number })

  get contentResizeIncrements(): AppKitView.Size
  set contentResizeIncrements(value: { width: number; height: number })

  get contentAspectRatio(): AppKitView.Size
  set contentAspectRatio(value: { width: number; height: number })

  center(): this

  close(): this

  performClose(): this

  makeMainWindow(): this

  orderOut(): this

  miniaturize(): this

  deminiaturize(): this

  zoom(): this

  toggleFullScreen(): this

  display(): this

  invalidateShadow(): this

  selectNextKeyView(): this

  selectPreviousKeyView(): this

  setFrame(
    x: number,
    y: number,
    width: number,
    height: number,
    display: boolean,
    animate: boolean
  ): this

  setFrameOrigin(x: number, y: number): this

  setFrameTopLeftPoint(x: number, y: number): this

  setContentSize(width: number, height: number): this

  makeFirstResponder(view: Wrapper | null): boolean

  /** Dispatch `event` to the view it is for, without going through the event queue. */
  sendEvent(event: Wrapper): this

  setFrameAutosaveName(name: string): boolean

  saveFrameUsingName(name: string): this

  setFrameUsingName(name: string): boolean

  readonly childWindows: AppKitWindow[]

  addChildWindow(child: Wrapper, ordered: number): this

  removeChildWindow(child: Wrapper): this

  orderBack(): this

  orderFront(): this

  makeKeyWindow(): this

  makeKeyAndOrderFront(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitWindow<M extends Record<keyof M, unknown[]> = AppKitWindow.Events> {
  /** `initWithContentRect:styleMask:backing:defer:`. */
  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    styleMask: number,
    backing: number,
    defer: boolean
  )

  static readonly StyleMask: {
    readonly Borderless: number
    readonly Titled: number
    readonly Closable: number
    readonly Miniaturizable: number
    readonly Resizable: number
    readonly UtilityWindow: number
    readonly DocModalWindow: number
    readonly NonactivatingPanel: number
    readonly HUDWindow: number
    readonly FullScreen: number
    readonly FullSizeContentView: number
  }

  static readonly Level: {
    readonly Normal: number
    readonly Floating: number
    readonly Submenu: number
    readonly TornOffMenu: number
    readonly ModalPanel: number
    readonly MainMenu: number
    readonly StatusBar: number
    readonly PopUpMenu: number
    readonly ScreenSaver: number
  }

  static readonly TitleVisibility: {
    readonly Visible: number
    readonly Hidden: number
  }

  static readonly ToolbarStyle: {
    readonly Automatic: number
    readonly Expanded: number
    readonly Preference: number
    readonly Unified: number
    readonly UnifiedCompact: number
  }

  static readonly CollectionBehavior: {
    readonly Default: number
    readonly CanJoinAllSpaces: number
    readonly MoveToActiveSpace: number
    readonly Managed: number
    readonly Transient: number
    readonly Stationary: number
    readonly ParticipatesInCycle: number
    readonly IgnoresCycle: number
    readonly FullScreenPrimary: number
    readonly FullScreenAuxiliary: number
    readonly FullScreenNone: number
    readonly FullScreenAllowsTiling: number
    readonly FullScreenDisallowsTiling: number
  }

  static readonly AnimationBehavior: {
    readonly Default: number
    readonly None: number
    readonly DocumentWindow: number
    readonly UtilityWindow: number
    readonly AlertPanel: number
  }

  static readonly TabbingMode: {
    readonly Automatic: number
    readonly Preferred: number
    readonly Disallowed: number
  }

  static readonly BackingStoreType: {
    readonly Buffered: number
  }

  static readonly OrderingMode: {
    readonly Above: number
    readonly Below: number
    readonly Out: number
  }
}

declare namespace AppKitWindow {
  export interface Events {
    didResize: []
    didMove: []
    willClose: []
    didBecomeKey: []
    didResignKey: []
    didBecomeMain: []
    didResignMain: []
    didMiniaturize: []
    didDeminiaturize: []
    didEnterFullScreen: []
    didExitFullScreen: []
    willStartLiveResize: []
    didEndLiveResize: []
    didChangeScreen: []
    didChangeBackingProperties: []
  }
}

export = AppKitWindow
