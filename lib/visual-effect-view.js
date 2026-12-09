const binding = require('../binding')
const AppKitView = require('./view')
const frame = require('./frame')

module.exports = exports = class AppKitVisualEffectView extends AppKitView {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.visualEffectViewInit(x, y, width, height)
  }

  get material() {
    return binding.visualEffectViewMaterial(this._tag)
  }

  set material(material) {
    binding.visualEffectViewMaterial(this._tag, material)
  }

  get blendingMode() {
    return binding.visualEffectViewBlendingMode(this._tag)
  }

  set blendingMode(blendingMode) {
    binding.visualEffectViewBlendingMode(this._tag, blendingMode)
  }

  get state() {
    return binding.visualEffectViewState(this._tag)
  }

  set state(state) {
    binding.visualEffectViewState(this._tag, state)
  }

  get emphasized() {
    return binding.visualEffectViewEmphasized(this._tag)
  }

  set emphasized(emphasized) {
    binding.visualEffectViewEmphasized(this._tag, emphasized)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitVisualEffectView }
    }
  }
}

exports.VisualEffectMaterial = {
  Titlebar: binding.VISUAL_EFFECT_VIEW_MATERIAL_TITLEBAR,
  Selection: binding.VISUAL_EFFECT_VIEW_MATERIAL_SELECTION,
  Menu: binding.VISUAL_EFFECT_VIEW_MATERIAL_MENU,
  Popover: binding.VISUAL_EFFECT_VIEW_MATERIAL_POPOVER,
  Sidebar: binding.VISUAL_EFFECT_VIEW_MATERIAL_SIDEBAR,
  HeaderView: binding.VISUAL_EFFECT_VIEW_MATERIAL_HEADER_VIEW,
  Sheet: binding.VISUAL_EFFECT_VIEW_MATERIAL_SHEET,
  WindowBackground: binding.VISUAL_EFFECT_VIEW_MATERIAL_WINDOW_BACKGROUND,
  HUDWindow: binding.VISUAL_EFFECT_VIEW_MATERIAL_HUD_WINDOW,
  FullScreenUI: binding.VISUAL_EFFECT_VIEW_MATERIAL_FULL_SCREEN_UI,
  ToolTip: binding.VISUAL_EFFECT_VIEW_MATERIAL_TOOL_TIP,
  ContentBackground: binding.VISUAL_EFFECT_VIEW_MATERIAL_CONTENT_BACKGROUND,
  UnderWindowBackground: binding.VISUAL_EFFECT_VIEW_MATERIAL_UNDER_WINDOW_BACKGROUND,
  UnderPageBackground: binding.VISUAL_EFFECT_VIEW_MATERIAL_UNDER_PAGE_BACKGROUND
}

exports.VisualEffectBlendingMode = {
  BehindWindow: binding.VISUAL_EFFECT_VIEW_BLENDING_MODE_BEHIND_WINDOW,
  WithinWindow: binding.VISUAL_EFFECT_VIEW_BLENDING_MODE_WITHIN_WINDOW
}

exports.VisualEffectState = {
  FollowsWindowActiveState: binding.VISUAL_EFFECT_VIEW_STATE_FOLLOWS_WINDOW_ACTIVE_STATE,
  Active: binding.VISUAL_EFFECT_VIEW_STATE_ACTIVE,
  Inactive: binding.VISUAL_EFFECT_VIEW_STATE_INACTIVE
}
