const binding = require('../binding')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const AppKitImage = require('./image')
const AppKitColor = require('./color')
const AppKitControl = require('./control')
const frame = require('./frame')

module.exports = exports = class AppKitImageView extends AppKitControl {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.imageViewInit(x, y, width, height, this)
  }

  get image() {
    return wrap(AppKitImage, binding.imageViewImage(this._tag))
  }

  set image(image) {
    binding.imageViewImage(this._tag, adopt(image))
  }

  get imageScaling() {
    return binding.imageViewImageScaling(this._tag)
  }

  set imageScaling(imageScaling) {
    binding.imageViewImageScaling(this._tag, imageScaling)
  }

  get imageAlignment() {
    return binding.imageViewImageAlignment(this._tag)
  }

  set imageAlignment(imageAlignment) {
    binding.imageViewImageAlignment(this._tag, imageAlignment)
  }

  get imageFrameStyle() {
    return binding.imageViewImageFrameStyle(this._tag)
  }

  set imageFrameStyle(imageFrameStyle) {
    binding.imageViewImageFrameStyle(this._tag, imageFrameStyle)
  }

  get editable() {
    return binding.imageViewEditable(this._tag)
  }

  set editable(editable) {
    binding.imageViewEditable(this._tag, editable)
  }

  get animates() {
    return binding.imageViewAnimates(this._tag)
  }

  set animates(animates) {
    binding.imageViewAnimates(this._tag, animates)
  }

  get contentTintColor() {
    return wrap(AppKitColor, binding.imageViewContentTintColor(this._tag))
  }

  set contentTintColor(contentTintColor) {
    binding.imageViewContentTintColor(this._tag, adopt(contentTintColor))
  }

  _onviewwilldraw() {
    this.emit('viewWillDraw')
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitImageView }
    }
  }

  _onchange() {
    this.emit('change')
  }
}

exports._events = {
  change: binding.IMAGE_VIEW_EVENT_CHANGE,
  viewWillDraw: binding.IMAGE_VIEW_EVENT_WILL_DRAW
}

exports.IMAGE_FRAME_STYLE = {
  NONE: binding.IMAGE_VIEW_FRAME_STYLE_NONE,
  PHOTO: binding.IMAGE_VIEW_FRAME_STYLE_PHOTO,
  GRAY_BEZEL: binding.IMAGE_VIEW_FRAME_STYLE_GRAY_BEZEL,
  GROOVE: binding.IMAGE_VIEW_FRAME_STYLE_GROOVE,
  BUTTON: binding.IMAGE_VIEW_FRAME_STYLE_BUTTON
}
