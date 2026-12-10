const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const observe = require('./events')
const retain = require('./retain')
const wrap = require('./wrap')
const { WRAP } = wrap
const EventEmitter = require('bare-events')
const AppKitView = require('./view')
const AppKitColor = require('./color')
const AppKitImage = require('./image')
const AppKitToolbar = require('./toolbar')
const AppKitAppearance = require('./appearance')
const AppKitScreen = require('./screen')
const CoreAnimationDisplayLink = require('bare-core-animation/display-link')

// The native window belongs to its wrapper, so ordered in windows are kept here
// to keep their wrappers reachable.
const presented = new Set()

module.exports = exports = class AppKitWindow extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

    this._contentView = null
    this._parentWindow = null
    this._toolbar = null
    this._screen = null
    this._retained = new Set()

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)

    observe(this)
  }

  _newListener(name) {
    observe.added(this, name)
  }

  _removeListener(name) {
    observe.removed(this, name)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  // `initWithContentRect:styleMask:backing:defer:`.
  _init(x, y, width, height, styleMask, backing, defer) {
    return binding.windowInit(x, y, width, height, styleMask, backing, defer, this)
  }

  get title() {
    return binding.windowTitle(this._tag)
  }

  set title(title) {
    binding.windowTitle(this._tag, title)
  }

  get subtitle() {
    return binding.windowSubtitle(this._tag)
  }

  set subtitle(subtitle) {
    binding.windowSubtitle(this._tag, subtitle)
  }

  get representedFilename() {
    return binding.windowRepresentedFilename(this._tag)
  }

  set representedFilename(representedFilename) {
    binding.windowRepresentedFilename(this._tag, representedFilename)
  }

  get miniwindowTitle() {
    return binding.windowMiniwindowTitle(this._tag)
  }

  set miniwindowTitle(miniwindowTitle) {
    binding.windowMiniwindowTitle(this._tag, miniwindowTitle)
  }

  get frameAutosaveName() {
    return binding.windowFrameAutosaveName(this._tag)
  }

  get contentView() {
    return retain(this, '_contentView', AppKitView, binding.windowContentView(this._tag))
  }

  set contentView(contentView) {
    binding.windowContentView(this._tag, adopt(contentView))

    this._contentView = contentView
  }

  get backgroundColor() {
    return wrap(AppKitColor, binding.windowBackgroundColor(this._tag))
  }

  set backgroundColor(backgroundColor) {
    binding.windowBackgroundColor(this._tag, adopt(backgroundColor))
  }

  get miniwindowImage() {
    return wrap(AppKitImage, binding.windowMiniwindowImage(this._tag))
  }

  set miniwindowImage(miniwindowImage) {
    binding.windowMiniwindowImage(this._tag, adopt(miniwindowImage))
  }

  get toolbar() {
    return retain(this, '_toolbar', AppKitToolbar, binding.windowToolbar(this._tag))
  }

  set toolbar(toolbar) {
    binding.windowToolbar(this._tag, adopt(toolbar))

    this._toolbar = toolbar
  }

  get appearance() {
    return wrap(AppKitAppearance, binding.windowAppearance(this._tag))
  }

  set appearance(appearance) {
    binding.windowAppearance(this._tag, adopt(appearance))
  }

  get effectiveAppearance() {
    return wrap(AppKitAppearance, binding.windowEffectiveAppearance(this._tag))
  }

  get parentWindow() {
    return retain(this, '_parentWindow', AppKitWindow, binding.windowParentWindow(this._tag))
  }

  set parentWindow(parentWindow) {
    binding.windowParentWindow(this._tag, adopt(parentWindow))

    this._parentWindow = parentWindow
  }

  get attachedSheet() {
    return wrap(AppKitWindow, binding.windowAttachedSheet(this._tag))
  }

  get styleMask() {
    return binding.windowStyleMask(this._tag)
  }

  set styleMask(styleMask) {
    binding.windowStyleMask(this._tag, styleMask)
  }

  get level() {
    return binding.windowLevel(this._tag)
  }

  set level(level) {
    binding.windowLevel(this._tag, level)
  }

  get collectionBehavior() {
    return binding.windowCollectionBehavior(this._tag)
  }

  set collectionBehavior(collectionBehavior) {
    binding.windowCollectionBehavior(this._tag, collectionBehavior)
  }

  get animationBehavior() {
    return binding.windowAnimationBehavior(this._tag)
  }

  set animationBehavior(animationBehavior) {
    binding.windowAnimationBehavior(this._tag, animationBehavior)
  }

  get titleVisibility() {
    return binding.windowTitleVisibility(this._tag)
  }

  set titleVisibility(titleVisibility) {
    binding.windowTitleVisibility(this._tag, titleVisibility)
  }

  get toolbarStyle() {
    return binding.windowToolbarStyle(this._tag)
  }

  set toolbarStyle(toolbarStyle) {
    binding.windowToolbarStyle(this._tag, toolbarStyle)
  }

  get titlebarSeparatorStyle() {
    return binding.windowTitlebarSeparatorStyle(this._tag)
  }

  set titlebarSeparatorStyle(titlebarSeparatorStyle) {
    binding.windowTitlebarSeparatorStyle(this._tag, titlebarSeparatorStyle)
  }

  get tabbingMode() {
    return binding.windowTabbingMode(this._tag)
  }

  set tabbingMode(tabbingMode) {
    binding.windowTabbingMode(this._tag, tabbingMode)
  }

  get windowNumber() {
    return binding.windowWindowNumber(this._tag)
  }

  get titlebarAppearsTransparent() {
    return binding.windowTitlebarAppearsTransparent(this._tag)
  }

  set titlebarAppearsTransparent(titlebarAppearsTransparent) {
    binding.windowTitlebarAppearsTransparent(this._tag, titlebarAppearsTransparent)
  }

  get excludedFromWindowsMenu() {
    return binding.windowExcludedFromWindowsMenu(this._tag)
  }

  set excludedFromWindowsMenu(excludedFromWindowsMenu) {
    binding.windowExcludedFromWindowsMenu(this._tag, excludedFromWindowsMenu)
  }

  get documentEdited() {
    return binding.windowDocumentEdited(this._tag)
  }

  set documentEdited(documentEdited) {
    binding.windowDocumentEdited(this._tag, documentEdited)
  }

  get movable() {
    return binding.windowMovable(this._tag)
  }

  set movable(movable) {
    binding.windowMovable(this._tag, movable)
  }

  get movableByWindowBackground() {
    return binding.windowMovableByWindowBackground(this._tag)
  }

  set movableByWindowBackground(movableByWindowBackground) {
    binding.windowMovableByWindowBackground(this._tag, movableByWindowBackground)
  }

  get hidesOnDeactivate() {
    return binding.windowHidesOnDeactivate(this._tag)
  }

  set hidesOnDeactivate(hidesOnDeactivate) {
    binding.windowHidesOnDeactivate(this._tag, hidesOnDeactivate)
  }

  get canHide() {
    return binding.windowCanHide(this._tag)
  }

  set canHide(canHide) {
    binding.windowCanHide(this._tag, canHide)
  }

  get hasShadow() {
    return binding.windowHasShadow(this._tag)
  }

  set hasShadow(hasShadow) {
    binding.windowHasShadow(this._tag, hasShadow)
  }

  get opaque() {
    return binding.windowOpaque(this._tag)
  }

  set opaque(opaque) {
    binding.windowOpaque(this._tag, opaque)
  }

  get preservesContentDuringLiveResize() {
    return binding.windowPreservesContentDuringLiveResize(this._tag)
  }

  set preservesContentDuringLiveResize(preservesContentDuringLiveResize) {
    binding.windowPreservesContentDuringLiveResize(this._tag, preservesContentDuringLiveResize)
  }

  get allowsConcurrentViewDrawing() {
    return binding.windowAllowsConcurrentViewDrawing(this._tag)
  }

  set allowsConcurrentViewDrawing(allowsConcurrentViewDrawing) {
    binding.windowAllowsConcurrentViewDrawing(this._tag, allowsConcurrentViewDrawing)
  }

  get viewsNeedDisplay() {
    return binding.windowViewsNeedDisplay(this._tag)
  }

  set viewsNeedDisplay(viewsNeedDisplay) {
    binding.windowViewsNeedDisplay(this._tag, viewsNeedDisplay)
  }

  get initialFirstResponder() {
    return wrap(AppKitView, binding.windowInitialFirstResponder(this._tag))
  }

  set initialFirstResponder(view) {
    binding.windowInitialFirstResponder(this._tag, view === null ? null : adopt(view))

    this._initialFirstResponder = view
  }

  get autorecalculatesKeyViewLoop() {
    return binding.windowAutorecalculatesKeyViewLoop(this._tag)
  }

  set autorecalculatesKeyViewLoop(autorecalculatesKeyViewLoop) {
    binding.windowAutorecalculatesKeyViewLoop(this._tag, autorecalculatesKeyViewLoop)
  }

  get worksWhenModal() {
    return binding.windowWorksWhenModal(this._tag)
  }

  get visible() {
    return binding.windowVisible(this._tag)
  }

  get keyWindow() {
    return binding.windowKeyWindow(this._tag)
  }

  get mainWindow() {
    return binding.windowMainWindow(this._tag)
  }

  get zoomed() {
    return binding.windowZoomed(this._tag)
  }

  get miniaturized() {
    return binding.windowMiniaturized(this._tag)
  }

  get inLiveResize() {
    return binding.windowInLiveResize(this._tag)
  }

  get onActiveSpace() {
    return binding.windowOnActiveSpace(this._tag)
  }

  get sheet() {
    return binding.windowSheet(this._tag)
  }

  get canBecomeKeyWindow() {
    return binding.windowCanBecomeKeyWindow(this._tag)
  }

  get canBecomeMainWindow() {
    return binding.windowCanBecomeMainWindow(this._tag)
  }

  get alphaValue() {
    return binding.windowAlphaValue(this._tag)
  }

  set alphaValue(alphaValue) {
    binding.windowAlphaValue(this._tag, alphaValue)
  }

  get backingScaleFactor() {
    return binding.windowBackingScaleFactor(this._tag)
  }

  get screen() {
    return retain(this, '_screen', AppKitScreen, binding.windowScreen(this._tag))
  }

  // `displayLinkWithTarget:selector:`, whose target and selector are the `tick`
  // event of the display link.
  displayLinkWithTarget() {
    binding.displayLinkCheck()

    return new CoreAnimationDisplayLink(Symbol.for('bare.core-animation.display-link'), this)
  }

  get frame() {
    return binding.windowFrame(this._tag)
  }

  get contentLayoutRect() {
    return binding.windowContentLayoutRect(this._tag)
  }

  get minSize() {
    return binding.windowMinSize(this._tag)
  }

  set minSize(minSize) {
    const { width, height } = minSize

    binding.windowMinSize(this._tag, width, height)
  }

  get maxSize() {
    return binding.windowMaxSize(this._tag)
  }

  set maxSize(maxSize) {
    const { width, height } = maxSize

    binding.windowMaxSize(this._tag, width, height)
  }

  get contentMinSize() {
    return binding.windowContentMinSize(this._tag)
  }

  set contentMinSize(contentMinSize) {
    const { width, height } = contentMinSize

    binding.windowContentMinSize(this._tag, width, height)
  }

  get contentMaxSize() {
    return binding.windowContentMaxSize(this._tag)
  }

  set contentMaxSize(contentMaxSize) {
    const { width, height } = contentMaxSize

    binding.windowContentMaxSize(this._tag, width, height)
  }

  get resizeIncrements() {
    return binding.windowResizeIncrements(this._tag)
  }

  set resizeIncrements(resizeIncrements) {
    const { width, height } = resizeIncrements

    binding.windowResizeIncrements(this._tag, width, height)
  }

  get aspectRatio() {
    return binding.windowAspectRatio(this._tag)
  }

  set aspectRatio(aspectRatio) {
    const { width, height } = aspectRatio

    binding.windowAspectRatio(this._tag, width, height)
  }

  get contentResizeIncrements() {
    return binding.windowContentResizeIncrements(this._tag)
  }

  set contentResizeIncrements(contentResizeIncrements) {
    const { width, height } = contentResizeIncrements

    binding.windowContentResizeIncrements(this._tag, width, height)
  }

  get contentAspectRatio() {
    return binding.windowContentAspectRatio(this._tag)
  }

  set contentAspectRatio(contentAspectRatio) {
    const { width, height } = contentAspectRatio

    binding.windowContentAspectRatio(this._tag, width, height)
  }

  center() {
    binding.windowCenter(this._tag)
    return this
  }

  close() {
    binding.windowClose(this._tag)
    return this
  }

  performClose() {
    binding.windowPerformClose(this._tag)
    return this
  }

  makeMainWindow() {
    binding.windowMakeMainWindow(this._tag)
    return this
  }

  orderOut() {
    binding.windowOrderOut(this._tag)
    return this
  }

  miniaturize() {
    binding.windowMiniaturize(this._tag)
    return this
  }

  deminiaturize() {
    binding.windowDeminiaturize(this._tag)
    return this
  }

  zoom() {
    binding.windowZoom(this._tag)
    return this
  }

  toggleFullScreen() {
    binding.windowToggleFullScreen(this._tag)
    return this
  }

  display() {
    binding.windowDisplay(this._tag)
    return this
  }

  invalidateShadow() {
    binding.windowInvalidateShadow(this._tag)
    return this
  }

  selectNextKeyView() {
    binding.windowSelectNextKeyView(this._tag)
    return this
  }

  selectPreviousKeyView() {
    binding.windowSelectPreviousKeyView(this._tag)
    return this
  }

  setFrame(x, y, width, height, display, animate) {
    binding.windowSetFrame(this._tag, x, y, width, height, display, animate)
    return this
  }

  setFrameOrigin(x, y) {
    binding.windowSetFrameOrigin(this._tag, x, y)
    return this
  }

  setFrameTopLeftPoint(x, y) {
    binding.windowSetFrameTopLeftPoint(this._tag, x, y)
    return this
  }

  setContentSize(width, height) {
    binding.windowSetContentSize(this._tag, width, height)
    return this
  }

  makeFirstResponder(view) {
    return binding.windowMakeFirstResponder(this._tag, adopt(view))
  }

  sendEvent(event) {
    binding.windowSendEvent(this._tag, adopt(event))
    return this
  }

  setFrameAutosaveName(name) {
    return binding.windowSetFrameAutosaveName(this._tag, name)
  }

  saveFrameUsingName(name) {
    binding.windowSaveFrameUsingName(this._tag, name)
    return this
  }

  setFrameUsingName(name) {
    return binding.windowSetFrameUsingName(this._tag, name)
  }

  get childWindows() {
    return binding.windowChildWindows(this._tag).map((tag) => wrap(AppKitWindow, tag))
  }

  addChildWindow(child, ordered) {
    binding.windowAddChildWindow(this._tag, adopt(child), ordered)
    this._retained.add(child)
    return this
  }

  removeChildWindow(child) {
    binding.windowRemoveChildWindow(this._tag, adopt(child))
    this._retained.delete(child)
    return this
  }

  orderBack() {
    binding.windowOrderBack(this._tag)
    presented.add(this)
    return this
  }

  orderFront() {
    binding.windowOrderFront(this._tag)
    presented.add(this)
    return this
  }

  makeKeyWindow() {
    binding.windowMakeKeyWindow(this._tag)
    presented.add(this)
    return this
  }

  makeKeyAndOrderFront() {
    binding.windowMakeKeyAndOrderFront(this._tag)
    presented.add(this)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitWindow }
    }
  }

  _onwillclose() {
    presented.delete(this)
    this.emit('willClose')
  }

  _ondidresize() {
    this.emit('didResize')
  }

  _ondidmove() {
    this.emit('didMove')
  }

  _ondidbecomekey() {
    this.emit('didBecomeKey')
  }

  _ondidresignkey() {
    this.emit('didResignKey')
  }

  _ondidbecomemain() {
    this.emit('didBecomeMain')
  }

  _ondidresignmain() {
    this.emit('didResignMain')
  }

  _ondidminiaturize() {
    this.emit('didMiniaturize')
  }

  _ondiddeminiaturize() {
    this.emit('didDeminiaturize')
  }

  _ondidenterfullscreen() {
    this.emit('didEnterFullScreen')
  }

  _ondidexitfullscreen() {
    this.emit('didExitFullScreen')
  }

  _onwillstartliveresize() {
    this.emit('willStartLiveResize')
  }

  _ondidendliveresize() {
    this.emit('didEndLiveResize')
  }

  _ondidchangescreen() {
    this.emit('didChangeScreen')
  }

  _ondidchangebackingproperties() {
    this.emit('didChangeBackingProperties')
  }
}

exports._events = {
  didResize: binding.WINDOW_EVENT_DID_RESIZE,
  didMove: binding.WINDOW_EVENT_DID_MOVE,
  willClose: binding.WINDOW_EVENT_WILL_CLOSE,
  didBecomeKey: binding.WINDOW_EVENT_DID_BECOME_KEY,
  didResignKey: binding.WINDOW_EVENT_DID_RESIGN_KEY,
  didBecomeMain: binding.WINDOW_EVENT_DID_BECOME_MAIN,
  didResignMain: binding.WINDOW_EVENT_DID_RESIGN_MAIN,
  didMiniaturize: binding.WINDOW_EVENT_DID_MINIATURIZE,
  didDeminiaturize: binding.WINDOW_EVENT_DID_DEMINIATURIZE,
  didEnterFullScreen: binding.WINDOW_EVENT_DID_ENTER_FULL_SCREEN,
  didExitFullScreen: binding.WINDOW_EVENT_DID_EXIT_FULL_SCREEN,
  willStartLiveResize: binding.WINDOW_EVENT_WILL_START_LIVE_RESIZE,
  didEndLiveResize: binding.WINDOW_EVENT_DID_END_LIVE_RESIZE,
  didChangeScreen: binding.WINDOW_EVENT_DID_CHANGE_SCREEN,
  didChangeBackingProperties: binding.WINDOW_EVENT_DID_CHANGE_BACKING_PROPERTIES
}

exports._always = binding.WINDOW_EVENT_WILL_CLOSE

exports.StyleMask = {
  Borderless: binding.WINDOW_STYLE_MASK_BORDERLESS,
  Titled: binding.WINDOW_STYLE_MASK_TITLED,
  Closable: binding.WINDOW_STYLE_MASK_CLOSABLE,
  Miniaturizable: binding.WINDOW_STYLE_MASK_MINIATURIZABLE,
  Resizable: binding.WINDOW_STYLE_MASK_RESIZABLE,
  UtilityWindow: binding.WINDOW_STYLE_MASK_UTILITY_WINDOW,
  DocModalWindow: binding.WINDOW_STYLE_MASK_DOC_MODAL_WINDOW,
  NonactivatingPanel: binding.WINDOW_STYLE_MASK_NONACTIVATING_PANEL,
  HUDWindow: binding.WINDOW_STYLE_MASK_HUD_WINDOW,
  FullScreen: binding.WINDOW_STYLE_MASK_FULL_SCREEN,
  FullSizeContentView: binding.WINDOW_STYLE_MASK_FULL_SIZE_CONTENT_VIEW
}

exports.Level = {
  Normal: binding.WINDOW_LEVEL_NORMAL,
  Floating: binding.WINDOW_LEVEL_FLOATING,
  Submenu: binding.WINDOW_LEVEL_SUBMENU,
  TornOffMenu: binding.WINDOW_LEVEL_TORN_OFF_MENU,
  ModalPanel: binding.WINDOW_LEVEL_MODAL_PANEL,
  MainMenu: binding.WINDOW_LEVEL_MAIN_MENU,
  StatusBar: binding.WINDOW_LEVEL_STATUS,
  PopUpMenu: binding.WINDOW_LEVEL_POP_UP_MENU,
  ScreenSaver: binding.WINDOW_LEVEL_SCREEN_SAVER
}

exports.TitleVisibility = {
  Visible: binding.WINDOW_TITLE_VISIBILITY_VISIBLE,
  Hidden: binding.WINDOW_TITLE_VISIBILITY_HIDDEN
}

exports.ToolbarStyle = {
  Automatic: binding.WINDOW_TOOLBAR_STYLE_AUTOMATIC,
  Expanded: binding.WINDOW_TOOLBAR_STYLE_EXPANDED,
  Preference: binding.WINDOW_TOOLBAR_STYLE_PREFERENCE,
  Unified: binding.WINDOW_TOOLBAR_STYLE_UNIFIED,
  UnifiedCompact: binding.WINDOW_TOOLBAR_STYLE_UNIFIED_COMPACT
}

exports.CollectionBehavior = {
  Default: binding.WINDOW_COLLECTION_BEHAVIOR_DEFAULT,
  CanJoinAllSpaces: binding.WINDOW_COLLECTION_BEHAVIOR_CAN_JOIN_ALL_SPACES,
  MoveToActiveSpace: binding.WINDOW_COLLECTION_BEHAVIOR_MOVE_TO_ACTIVE_SPACE,
  Managed: binding.WINDOW_COLLECTION_BEHAVIOR_MANAGED,
  Transient: binding.WINDOW_COLLECTION_BEHAVIOR_TRANSIENT,
  Stationary: binding.WINDOW_COLLECTION_BEHAVIOR_STATIONARY,
  ParticipatesInCycle: binding.WINDOW_COLLECTION_BEHAVIOR_PARTICIPATES_IN_CYCLE,
  IgnoresCycle: binding.WINDOW_COLLECTION_BEHAVIOR_IGNORES_CYCLE,
  FullScreenPrimary: binding.WINDOW_COLLECTION_BEHAVIOR_FULL_SCREEN_PRIMARY,
  FullScreenAuxiliary: binding.WINDOW_COLLECTION_BEHAVIOR_FULL_SCREEN_AUXILIARY,
  FullScreenNone: binding.WINDOW_COLLECTION_BEHAVIOR_FULL_SCREEN_NONE,
  FullScreenAllowsTiling: binding.WINDOW_COLLECTION_BEHAVIOR_ALLOWS_TILING,
  FullScreenDisallowsTiling: binding.WINDOW_COLLECTION_BEHAVIOR_DISALLOWS_TILING
}

exports.AnimationBehavior = {
  Default: binding.WINDOW_ANIMATION_BEHAVIOR_DEFAULT,
  None: binding.WINDOW_ANIMATION_BEHAVIOR_NONE,
  DocumentWindow: binding.WINDOW_ANIMATION_BEHAVIOR_DOCUMENT_WINDOW,
  UtilityWindow: binding.WINDOW_ANIMATION_BEHAVIOR_UTILITY_WINDOW,
  AlertPanel: binding.WINDOW_ANIMATION_BEHAVIOR_ALERT_PANEL
}

exports.TabbingMode = {
  Automatic: binding.WINDOW_TABBING_MODE_AUTOMATIC,
  Preferred: binding.WINDOW_TABBING_MODE_PREFERRED,
  Disallowed: binding.WINDOW_TABBING_MODE_DISALLOWED
}

exports.BackingStoreType = {
  Buffered: binding.BACKING_STORE_BUFFERED
}

exports.OrderingMode = {
  Above: binding.WINDOW_ORDERING_ABOVE,
  Below: binding.WINDOW_ORDERING_BELOW,
  Out: binding.WINDOW_ORDERING_OUT
}
