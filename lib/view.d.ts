import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import CoreAnimationDisplayLink = require('bare-core-animation/display-link')
import CoreAnimationLayer = require('bare-core-animation/layer')
import EventEmitter from 'bare-events'
import AppKitAppearance = require('./appearance')
import AppKitEvent = require('./event')
import AppKitLayoutAnchor = require('./layout-anchor')
import AppKitLayoutDimension = require('./layout-dimension')
import AppKitMenu = require('./menu')
import AppKitScrollView = require('./scroll-view')
import FoundationUndoManager = require('bare-foundation/undo-manager')
import AppKitWindow = require('./window')

/** The base of every view, as an `NSView`. A view added to another view is kept alive by it, so its listeners keep working. */
interface AppKitView<
  M extends Record<keyof M, unknown[]> = AppKitView.Events
> extends EventEmitter<M> {
  /**
   * Whether the view measures from its top. Set it on a `View` before it has subviews. A subclass
   * may override it instead, as in AppKit, and is then asked each time.
   */
  flipped: boolean

  /** A subclass of `View` may override it, as in AppKit. */
  readonly acceptsFirstResponder: boolean

  /** The point is in the coordinates of the superview. A subclass of `View` may override it, as in AppKit. */
  hitTest(x: number, y: number): AppKitView | null

  get frame(): { x: number; y: number; width: number; height: number }
  set frame(value: { x: number; y: number; width: number; height: number })

  get bounds(): { x: number; y: number; width: number; height: number }
  set bounds(value: { x: number; y: number; width: number; height: number })

  hidden: boolean

  readonly hiddenOrHasHiddenAncestor: boolean

  alphaValue: number

  toolTip: string | null

  autoresizingMask: number

  autoresizesSubviews: boolean

  translatesAutoresizingMaskIntoConstraints: boolean

  wantsLayer: boolean

  /** The Core Animation layer of the view, or `null` until it has one. */
  get layer(): CoreAnimationLayer | null
  set layer(layer: Wrapper | null)

  /**
   * `displayLinkWithTarget:selector:`. A display link that follows the display of this object.
   * Its target and selector are the `tick` event of the display link. Needs macOS 14.
   */
  displayLinkWithTarget(): CoreAnimationDisplayLink

  needsDisplay: boolean

  needsLayout: boolean

  readonly fittingSize: AppKitView.Size

  readonly intrinsicContentSize: AppKitView.Size

  readonly safeAreaInsets: { top: number; left: number; bottom: number; right: number }

  readonly superview: AppKitView | null

  subviews: AppKitView[]

  addSubview(view: AppKitView): this
  addSubview(view: AppKitView, ordering: number, relativeTo: AppKitView | null): this

  removeFromSuperview(): this

  display(): this

  layout(): this

  readonly topAnchor: AppKitLayoutAnchor

  readonly bottomAnchor: AppKitLayoutAnchor

  readonly leadingAnchor: AppKitLayoutAnchor

  readonly trailingAnchor: AppKitLayoutAnchor

  readonly leftAnchor: AppKitLayoutAnchor

  readonly rightAnchor: AppKitLayoutAnchor

  readonly widthAnchor: AppKitLayoutDimension

  readonly heightAnchor: AppKitLayoutDimension

  readonly centerXAnchor: AppKitLayoutAnchor

  readonly centerYAnchor: AppKitLayoutAnchor

  readonly firstBaselineAnchor: AppKitLayoutAnchor

  readonly lastBaselineAnchor: AppKitLayoutAnchor

  appearance: AppKitAppearance | null

  readonly effectiveAppearance: AppKitAppearance | null

  needsUpdateConstraints: boolean

  setContentHuggingPriority(priority: number, orientation: number): this

  setContentCompressionResistancePriority(priority: number, orientation: number): this

  readonly undoManager: FoundationUndoManager | null

  layoutSubtreeIfNeeded(): this

  addTrackingArea(area: Wrapper): this

  removeTrackingArea(area: Wrapper): this

  get menu(): AppKitMenu | null
  set menu(value: Wrapper | null)

  readonly visibleRect: { x: number; y: number; width: number; height: number }

  clipsToBounds: boolean

  canDrawSubviewsIntoLayer: boolean

  layerContentsRedrawPolicy: number

  /** A `FocusRingType` constant. */
  focusRingType: number

  readonly opaque: boolean

  readonly allowsVibrancy: boolean

  readonly rotatedFromBase: boolean

  readonly inLiveResize: boolean

  readonly canBecomeKeyView: boolean

  userInterfaceLayoutDirection: number

  nextKeyView: AppKitView | null

  readonly window: AppKitWindow | null

  readonly enclosingScrollView: AppKitScrollView | null

  convertPointFromView(x: number, y: number, view?: Wrapper | null): AppKitView.Point

  convertPointToView(x: number, y: number, view?: Wrapper | null): AppKitView.Point

  setNeedsDisplayInRect(x: number, y: number, width: number, height: number): this

  scrollPoint(x: number, y: number): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitView<M extends Record<keyof M, unknown[]> = AppKitView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly AutoresizingMaskOptions: {
    readonly None: number
    readonly MinXMargin: number
    readonly Width: number
    readonly MaxXMargin: number
    readonly MinYMargin: number
    readonly Height: number
    readonly MaxYMargin: number
  }
}

declare namespace AppKitView {
  export interface Point {
    x: number
    y: number
  }

  export interface Size {
    width: number
    height: number
  }

  export interface Rect extends Point, Size {}

  export interface Insets {
    top: number
    left: number
    bottom: number
    right: number
  }

  /** A range of characters, as UTF-16 offsets. */
  export interface Range {
    location: number
    length: number
  }

  export interface Events {
    mouseDown: [event: AppKitEvent]
    mouseUp: [event: AppKitEvent]
    mouseDragged: [event: AppKitEvent]
    mouseMoved: [event: AppKitEvent]
    rightMouseDown: [event: AppKitEvent]
    rightMouseUp: [event: AppKitEvent]
    otherMouseDown: [event: AppKitEvent]
    otherMouseUp: [event: AppKitEvent]
    otherMouseDragged: [event: AppKitEvent]
    mouseEntered: [event: AppKitEvent]
    mouseExited: [event: AppKitEvent]
    cursorUpdate: [event: AppKitEvent]
    scrollWheel: [event: AppKitEvent]
    keyDown: [event: AppKitEvent]
    keyUp: [event: AppKitEvent]
    flagsChanged: [event: AppKitEvent]
    viewWillDraw: []
    viewDidChangeEffectiveAppearance: []
  }
}

export = AppKitView
