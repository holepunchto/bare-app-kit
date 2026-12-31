const EventEmitter = require('bare-events')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const scratch = require('./scratch')
const observe = require('./events')
const retain = require('./retain')
const wrap = require('./wrap')
const { WRAP } = wrap
const AppKitMenu = require('./menu')
const AppKitLayoutAnchor = require('./layout-anchor')
const AppKitLayoutDimension = require('./layout-dimension')
const AppKitAppearance = require('./appearance')
const FoundationUndoManager = require('bare-foundation/undo-manager')
const CoreAnimationDisplayLink = require('bare-core-animation/display-link')
const CoreAnimationLayer = require('bare-core-animation/layer')
const frame = require('./frame')
const { answer } = observe
const AppKitEvent = require('./event')

// Responder methods that handle an event, by the name of their `VIEW_EVENT`
// constant.
const RESPONDER = [
  'mouseDown',
  'mouseUp',
  'mouseDragged',
  'mouseMoved',
  'rightMouseDown',
  'rightMouseUp',
  'otherMouseDown',
  'otherMouseUp',
  'otherMouseDragged',
  'mouseEntered',
  'mouseExited',
  'cursorUpdate',
  'scrollWheel',
  'keyDown',
  'keyUp',
  'flagsChanged'
]

// A subclass answers for AppKit by overriding the method, as in Objective-C.
// Only the views this class makes can, not those of subclasses that wrap
// another AppKit class.
function overrides(view) {
  for (
    let prototype = Object.getPrototypeOf(view);
    prototype !== exports.prototype;
    prototype = Object.getPrototypeOf(prototype)
  ) {
    for (const name in exports._answers) {
      const descriptor = Object.getOwnPropertyDescriptor(prototype, name)

      if (descriptor === undefined) continue

      // A setter alone hides the getter, so AppKit would be answered `undefined`.
      if ('set' in descriptor && descriptor.get === undefined) {
        throw new TypeError(
          `${view.constructor.name} overrides the setter of '${name}' without its getter`
        )
      }

      if (view._init !== exports.prototype._init) {
        throw new TypeError(`${view.constructor.name} cannot override '${name}'`)
      }

      answer(view, name, true)
    }
  }
}

function holder(tag) {
  const superview = binding.viewSuperview(tag)

  if (superview === null) return null

  return binding.wrapper(superview) || null
}

module.exports = exports = class AppKitView extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag
    this._retained = new Set()
    this._menu = null

    this._token = binding.claim(this._tag, this)

    observe(this)

    if (tag === null) overrides(this)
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

  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.viewInit(x, y, width, height, this)
  }

  get flipped() {
    return binding.viewFlipped(this._tag)
  }

  set flipped(flipped) {
    binding.viewFlipped(this._tag, flipped)
  }

  get acceptsFirstResponder() {
    return binding.viewAcceptsFirstResponder(this._tag)
  }

  hitTest(x, y) {
    return wrap(AppKitView, binding.viewHitTest(this._tag, x, y))
  }

  _isflipped() {
    return this.flipped
  }

  _acceptsfirstresponder() {
    return this.acceptsFirstResponder
  }

  _hittest(x, y) {
    const view = this.hitTest(x, y)

    return view === null ? null : adopt(view)
  }

  get frame() {
    binding.viewFrameInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  set frame(frame) {
    const { x, y, width, height } = frame

    binding.viewFrame(this._tag, x, y, width, height)
  }

  get bounds() {
    binding.viewBoundsInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  set bounds(bounds) {
    const { x, y, width, height } = bounds

    binding.viewBounds(this._tag, x, y, width, height)
  }

  get hidden() {
    return binding.viewHidden(this._tag)
  }

  set hidden(hidden) {
    binding.viewHidden(this._tag, hidden)
  }

  get hiddenOrHasHiddenAncestor() {
    return binding.viewHiddenOrHasHiddenAncestor(this._tag)
  }

  get alphaValue() {
    return binding.viewAlphaValue(this._tag)
  }

  set alphaValue(alphaValue) {
    binding.viewAlphaValue(this._tag, alphaValue)
  }

  get toolTip() {
    return binding.viewToolTip(this._tag)
  }

  set toolTip(toolTip) {
    binding.viewToolTip(this._tag, toolTip)
  }

  get autoresizingMask() {
    return binding.viewAutoresizingMask(this._tag)
  }

  set autoresizingMask(autoresizingMask) {
    binding.viewAutoresizingMask(this._tag, autoresizingMask)
  }

  get autoresizesSubviews() {
    return binding.viewAutoresizesSubviews(this._tag)
  }

  set autoresizesSubviews(autoresizesSubviews) {
    binding.viewAutoresizesSubviews(this._tag, autoresizesSubviews)
  }

  get translatesAutoresizingMaskIntoConstraints() {
    return binding.viewTranslatesAutoresizingMaskIntoConstraints(this._tag)
  }

  set translatesAutoresizingMaskIntoConstraints(translates) {
    binding.viewTranslatesAutoresizingMaskIntoConstraints(this._tag, translates)
  }

  get wantsLayer() {
    return binding.viewWantsLayer(this._tag)
  }

  set wantsLayer(wantsLayer) {
    binding.viewWantsLayer(this._tag, wantsLayer)
  }

  get layer() {
    return registry.wrap(binding, binding.viewLayer(this._tag), CoreAnimationLayer)
  }

  set layer(layer) {
    binding.viewLayer(this._tag, adopt(layer))
  }

  // `displayLinkWithTarget:selector:`, whose target and selector are the `tick`
  // event of the display link.
  displayLinkWithTarget() {
    binding.displayLinkCheck()

    return new CoreAnimationDisplayLink(Symbol.for('bare.core-animation.display-link'), this)
  }

  get needsDisplay() {
    return binding.viewNeedsDisplay(this._tag)
  }

  set needsDisplay(needsDisplay) {
    binding.viewNeedsDisplay(this._tag, needsDisplay)
  }

  get needsLayout() {
    return binding.viewNeedsLayout(this._tag)
  }

  set needsLayout(needsLayout) {
    binding.viewNeedsLayout(this._tag, needsLayout)
  }

  get fittingSize() {
    return binding.viewFittingSize(this._tag)
  }

  get intrinsicContentSize() {
    return binding.viewIntrinsicContentSize(this._tag)
  }

  get safeAreaInsets() {
    binding.viewSafeAreaInsetsInto(this._tag, scratch.buffer, 0)

    return { top: scratch[0], left: scratch[1], bottom: scratch[2], right: scratch[3] }
  }

  get superview() {
    return wrap(AppKitView, binding.viewSuperview(this._tag))
  }

  get subviews() {
    return binding.viewSubviews(this._tag).map((tag) => wrap(AppKitView, tag))
  }

  set subviews(subviews) {
    for (const view of this.subviews) this._retained.delete(view)

    binding.viewSubviews(
      this._tag,
      subviews.map((view) => this._attach(view))
    )
  }

  // Holding the wrapper keeps its listeners alive. Only one of our views should
  // hold it, so the previous superview lets go. AppKit detaches the native view
  // itself.
  _attach(view) {
    const tag = adopt(view)
    const superview = holder(tag)

    if (superview !== null) superview._retained.delete(view)

    this._retained.add(view)

    return tag
  }

  // `addSubview:` and `addSubview:positioned:relativeTo:`.
  addSubview(view, ...positioned) {
    if (positioned.length !== 0 && positioned.length !== 2) {
      throw new TypeError(
        `Expected a view, or a view, an ordering and a view, got ${positioned.length + 1} arguments`
      )
    }

    const tag = this._attach(view)

    if (positioned.length === 0) {
      binding.viewAddSubview(this._tag, tag)
    } else {
      const [ordering, relativeTo] = positioned

      binding.viewAddSubview(
        this._tag,
        tag,
        ordering,
        relativeTo === null ? null : adopt(relativeTo)
      )
    }

    return this
  }

  removeFromSuperview() {
    const superview = holder(this._tag)

    if (superview !== null) superview._retained.delete(this)

    binding.viewRemoveFromSuperview(this._tag)

    return this
  }

  display() {
    binding.viewDisplay(this._tag)
    return this
  }

  layout() {
    binding.viewLayout(this._tag)
    return this
  }

  get topAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewTopAnchor(this._tag))
  }

  get bottomAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewBottomAnchor(this._tag))
  }

  get leadingAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewLeadingAnchor(this._tag))
  }

  get trailingAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewTrailingAnchor(this._tag))
  }

  get leftAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewLeftAnchor(this._tag))
  }

  get rightAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewRightAnchor(this._tag))
  }

  get widthAnchor() {
    return wrap(AppKitLayoutDimension, binding.viewWidthAnchor(this._tag))
  }

  get heightAnchor() {
    return wrap(AppKitLayoutDimension, binding.viewHeightAnchor(this._tag))
  }

  get centerXAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewCenterXAnchor(this._tag))
  }

  get centerYAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewCenterYAnchor(this._tag))
  }

  get firstBaselineAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewFirstBaselineAnchor(this._tag))
  }

  get lastBaselineAnchor() {
    return wrap(AppKitLayoutAnchor, binding.viewLastBaselineAnchor(this._tag))
  }

  get appearance() {
    return wrap(AppKitAppearance, binding.viewAppearance(this._tag))
  }

  set appearance(appearance) {
    binding.viewAppearance(this._tag, adopt(appearance))
  }

  get effectiveAppearance() {
    return wrap(AppKitAppearance, binding.viewEffectiveAppearance(this._tag))
  }

  get needsUpdateConstraints() {
    return binding.viewNeedsUpdateConstraints(this._tag)
  }

  set needsUpdateConstraints(needsUpdateConstraints) {
    binding.viewNeedsUpdateConstraints(this._tag, needsUpdateConstraints)
  }

  setContentHuggingPriority(priority, orientation) {
    binding.viewSetContentHuggingPriority(this._tag, priority, orientation)
    return this
  }

  setContentCompressionResistancePriority(priority, orientation) {
    binding.viewSetContentCompressionResistancePriority(this._tag, priority, orientation)
    return this
  }

  get undoManager() {
    return registry.wrap(binding, binding.viewUndoManager(this._tag), FoundationUndoManager)
  }

  layoutSubtreeIfNeeded() {
    binding.viewLayoutSubtreeIfNeeded(this._tag)
    return this
  }

  addTrackingArea(area) {
    binding.viewAddTrackingArea(this._tag, adopt(area))
    return this
  }

  removeTrackingArea(area) {
    binding.viewRemoveTrackingArea(this._tag, adopt(area))
    return this
  }

  get menu() {
    return retain(this, '_menu', AppKitMenu, binding.viewMenu(this._tag))
  }

  set menu(menu) {
    binding.viewMenu(this._tag, adopt(menu))
    this._menu = menu
  }

  get visibleRect() {
    binding.viewVisibleRectInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  get clipsToBounds() {
    return binding.viewClipsToBounds(this._tag)
  }

  set clipsToBounds(clipsToBounds) {
    binding.viewClipsToBounds(this._tag, clipsToBounds)
  }

  get canDrawSubviewsIntoLayer() {
    return binding.viewCanDrawSubviewsIntoLayer(this._tag)
  }

  set canDrawSubviewsIntoLayer(canDrawSubviewsIntoLayer) {
    binding.viewCanDrawSubviewsIntoLayer(this._tag, canDrawSubviewsIntoLayer)
  }

  get layerContentsRedrawPolicy() {
    return binding.viewLayerContentsRedrawPolicy(this._tag)
  }

  set layerContentsRedrawPolicy(layerContentsRedrawPolicy) {
    binding.viewLayerContentsRedrawPolicy(this._tag, layerContentsRedrawPolicy)
  }

  get focusRingType() {
    return binding.viewFocusRingType(this._tag)
  }

  set focusRingType(focusRingType) {
    binding.viewFocusRingType(this._tag, focusRingType)
  }

  get opaque() {
    return binding.viewOpaque(this._tag)
  }

  get allowsVibrancy() {
    return binding.viewAllowsVibrancy(this._tag)
  }

  get rotatedFromBase() {
    return binding.viewRotatedFromBase(this._tag)
  }

  get inLiveResize() {
    return binding.viewInLiveResize(this._tag)
  }

  get canBecomeKeyView() {
    return binding.viewCanBecomeKeyView(this._tag)
  }

  get userInterfaceLayoutDirection() {
    return binding.viewUserInterfaceLayoutDirection(this._tag)
  }

  set userInterfaceLayoutDirection(userInterfaceLayoutDirection) {
    binding.viewUserInterfaceLayoutDirection(this._tag, userInterfaceLayoutDirection)
  }

  get nextKeyView() {
    return wrap(AppKitView, binding.viewNextKeyView(this._tag))
  }

  set nextKeyView(nextKeyView) {
    binding.viewNextKeyView(this._tag, adopt(nextKeyView))
  }

  get window() {
    // Required here, not at the top, because both are subclasses of this class.
    const AppKitWindow = require('./window')

    return wrap(AppKitWindow, binding.viewWindow(this._tag))
  }

  get enclosingScrollView() {
    const AppKitScrollView = require('./scroll-view')

    return wrap(AppKitScrollView, binding.viewEnclosingScrollView(this._tag))
  }

  convertPointFromView(x, y, view = null) {
    return binding.viewConvertPointFromView(this._tag, x, y, adopt(view))
  }

  convertPointToView(x, y, view = null) {
    return binding.viewConvertPointToView(this._tag, x, y, adopt(view))
  }

  setNeedsDisplayInRect(x, y, width, height) {
    binding.viewSetNeedsDisplayInRect(this._tag, x, y, width, height)
    return this
  }

  scrollPoint(x, y) {
    binding.viewScrollPoint(this._tag, x, y)
    return this
  }

  _onviewdidchangeeffectiveappearance() {
    this.emit('viewDidChangeEffectiveAppearance')
  }

  _onviewwilldraw() {
    this.emit('viewWillDraw')
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitView }
    }
  }
}

exports.AutoresizingMaskOptions = {
  None: binding.VIEW_AUTORESIZING_NONE,
  MinXMargin: binding.VIEW_AUTORESIZING_MIN_X_MARGIN,
  Width: binding.VIEW_AUTORESIZING_WIDTH_SIZABLE,
  MaxXMargin: binding.VIEW_AUTORESIZING_MAX_X_MARGIN,
  MinYMargin: binding.VIEW_AUTORESIZING_MIN_Y_MARGIN,
  Height: binding.VIEW_AUTORESIZING_HEIGHT_SIZABLE,
  MaxYMargin: binding.VIEW_AUTORESIZING_MAX_Y_MARGIN
}

exports._events = {
  viewWillDraw: binding.VIEW_EVENT_VIEW_WILL_DRAW,
  viewDidChangeEffectiveAppearance: binding.VIEW_EVENT_VIEW_DID_CHANGE_EFFECTIVE_APPEARANCE
}

exports._answers = {
  flipped: binding.VIEW_ANSWER_IS_FLIPPED,
  acceptsFirstResponder: binding.VIEW_ANSWER_ACCEPTS_FIRST_RESPONDER,
  hitTest: binding.VIEW_ANSWER_HIT_TEST
}

for (const name of RESPONDER) {
  const constant = 'VIEW_EVENT_' + name.replace(/[A-Z]/g, (c) => '_' + c).toUpperCase()

  exports._events[name] = binding[constant]

  exports.prototype['_on' + name.toLowerCase()] = function (event) {
    this.emit(name, wrap(AppKitEvent, event))
  }
}
