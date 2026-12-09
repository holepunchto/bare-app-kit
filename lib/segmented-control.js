const binding = require('../binding')
const AppKitControl = require('./control')
const frame = require('./frame')

module.exports = exports = class AppKitSegmentedControl extends AppKitControl {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.segmentedControlInit(x, y, width, height, this)
  }

  get segmentCount() {
    return binding.segmentedControlSegmentCount(this._tag)
  }

  set segmentCount(segmentCount) {
    binding.segmentedControlSegmentCount(this._tag, segmentCount)
  }

  get selectedSegment() {
    return binding.segmentedControlSelectedSegment(this._tag)
  }

  set selectedSegment(selectedSegment) {
    binding.segmentedControlSelectedSegment(this._tag, selectedSegment)
  }

  get segmentStyle() {
    return binding.segmentedControlSegmentStyle(this._tag)
  }

  set segmentStyle(segmentStyle) {
    binding.segmentedControlSegmentStyle(this._tag, segmentStyle)
  }

  get trackingMode() {
    return binding.segmentedControlTrackingMode(this._tag)
  }

  set trackingMode(trackingMode) {
    binding.segmentedControlTrackingMode(this._tag, trackingMode)
  }

  get segmentDistribution() {
    return binding.segmentedControlSegmentDistribution(this._tag)
  }

  set segmentDistribution(segmentDistribution) {
    binding.segmentedControlSegmentDistribution(this._tag, segmentDistribution)
  }

  setLabel(label, segment) {
    binding.segmentedControlSetLabelForSegment(this._tag, label, segment)
    return this
  }

  labelForSegment(segment) {
    return binding.segmentedControlLabelForSegment(this._tag, segment)
  }

  setWidth(width, segment) {
    binding.segmentedControlSetWidthForSegment(this._tag, width, segment)
    return this
  }

  widthForSegment(segment) {
    return binding.segmentedControlWidthForSegment(this._tag, segment)
  }

  setSelected(selected, segment) {
    binding.segmentedControlSetSelectedForSegment(this._tag, selected, segment)
    return this
  }

  isSelectedForSegment(segment) {
    return binding.segmentedControlSelectedForSegment(this._tag, segment)
  }

  setEnabled(enabled, segment) {
    binding.segmentedControlSetEnabledForSegment(this._tag, enabled, segment)
    return this
  }

  isEnabledForSegment(segment) {
    return binding.segmentedControlEnabledForSegment(this._tag, segment)
  }

  setToolTip(toolTip, segment) {
    binding.segmentedControlSetToolTipForSegment(this._tag, toolTip, segment)
    return this
  }

  toolTipForSegment(segment) {
    return binding.segmentedControlToolTipForSegment(this._tag, segment)
  }

  setTag(tag, segment) {
    binding.segmentedControlSetTagForSegment(this._tag, tag, segment)
    return this
  }

  tagForSegment(segment) {
    return binding.segmentedControlTagForSegment(this._tag, segment)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitSegmentedControl }
    }
  }

  _onchange() {
    this.emit('change')
  }
}

exports._events = {
  change: binding.SEGMENTED_CONTROL_EVENT_CHANGE
}

exports.SegmentStyle = {
  Automatic: binding.SEGMENTED_CONTROL_STYLE_AUTOMATIC,
  Rounded: binding.SEGMENTED_CONTROL_STYLE_ROUNDED,
  RoundRect: binding.SEGMENTED_CONTROL_STYLE_ROUND_RECT,
  TexturedSquare: binding.SEGMENTED_CONTROL_STYLE_TEXTURED_SQUARE,
  SmallSquare: binding.SEGMENTED_CONTROL_STYLE_SMALL_SQUARE,
  Separated: binding.SEGMENTED_CONTROL_STYLE_SEPARATED
}

exports.SegmentSwitchTracking = {
  SelectOne: binding.SEGMENTED_CONTROL_TRACKING_MODE_SELECT_ONE,
  SelectAny: binding.SEGMENTED_CONTROL_TRACKING_MODE_SELECT_ANY,
  Momentary: binding.SEGMENTED_CONTROL_TRACKING_MODE_MOMENTARY,
  MomentaryAccelerator: binding.SEGMENTED_CONTROL_TRACKING_MODE_MOMENTARY_ACCELERATOR
}

exports.SegmentDistribution = {
  Fit: binding.SEGMENTED_CONTROL_DISTRIBUTION_FIT,
  Fill: binding.SEGMENTED_CONTROL_DISTRIBUTION_FILL,
  FillEqually: binding.SEGMENTED_CONTROL_DISTRIBUTION_FILL_EQUALLY,
  FillProportionally: binding.SEGMENTED_CONTROL_DISTRIBUTION_FILL_PROPORTIONALLY
}
