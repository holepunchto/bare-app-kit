const binding = require('../binding')
const registry = require('bare-foundation-registry')
const scratch = require('./scratch')
const wrap = require('./wrap')
const CoreAnimationDisplayLink = require('bare-core-animation/display-link')
const { WRAP } = wrap

module.exports = exports = class AppKitScreen {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  static get mainScreen() {
    return wrap(AppKitScreen, binding.screenMain())
  }

  static get deepestScreen() {
    return wrap(AppKitScreen, binding.screenDeepest())
  }

  static get screens() {
    return binding.screenScreens().map((tag) => wrap(AppKitScreen, tag))
  }

  // `displayLinkWithTarget:selector:`, whose target and selector are the `tick`
  // event of the display link.
  displayLinkWithTarget() {
    binding.displayLinkCheck()

    return new CoreAnimationDisplayLink(Symbol.for('bare.core-animation.display-link'), this)
  }

  get frame() {
    binding.screenFrameInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  get visibleFrame() {
    binding.screenVisibleFrameInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  get backingScaleFactor() {
    return binding.screenBackingScaleFactor(this._tag)
  }

  get localizedName() {
    return binding.screenLocalizedName(this._tag)
  }

  get safeAreaInsets() {
    binding.screenSafeAreaInsetsInto(this._tag, scratch.buffer, 0)

    return { top: scratch[0], left: scratch[1], bottom: scratch[2], right: scratch[3] }
  }

  get maximumFramesPerSecond() {
    return binding.screenMaximumFramesPerSecond(this._tag)
  }

  get minimumRefreshInterval() {
    return binding.screenMinimumRefreshInterval(this._tag)
  }

  get maximumRefreshInterval() {
    return binding.screenMaximumRefreshInterval(this._tag)
  }

  get displayUpdateGranularity() {
    return binding.screenDisplayUpdateGranularity(this._tag)
  }

  get auxiliaryTopLeftArea() {
    binding.screenAuxiliaryTopLeftAreaInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  get auxiliaryTopRightArea() {
    binding.screenAuxiliaryTopRightAreaInto(this._tag, scratch.buffer, 0)

    return { x: scratch[0], y: scratch[1], width: scratch[2], height: scratch[3] }
  }

  get maximumExtendedDynamicRangeColorComponentValue() {
    return binding.screenMaximumExtendedDynamicRangeColorComponentValue(this._tag)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitScreen }
    }
  }
}
