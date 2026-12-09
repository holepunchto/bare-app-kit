const binding = require('../binding')
const AppKitTextField = require('./text-field')
const frame = require('./frame')

module.exports = exports = class AppKitTokenField extends AppKitTextField {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.tokenFieldInit(x, y, width, height, this)
  }

  get tokenStyle() {
    return binding.tokenFieldTokenStyle(this._tag)
  }

  set tokenStyle(tokenStyle) {
    binding.tokenFieldTokenStyle(this._tag, tokenStyle)
  }

  get completionDelay() {
    return binding.tokenFieldCompletionDelay(this._tag)
  }

  set completionDelay(completionDelay) {
    binding.tokenFieldCompletionDelay(this._tag, completionDelay)
  }

  get objectValue() {
    return binding.tokenFieldObjectValue(this._tag)
  }

  set objectValue(objectValue) {
    binding.tokenFieldObjectValue(this._tag, objectValue)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitTokenField }
    }
  }
}

exports._events = {
  change: binding.TOKEN_FIELD_EVENT_CHANGE,
  didChange: binding.TOKEN_FIELD_EVENT_DID_CHANGE,
  didBeginEditing: binding.TOKEN_FIELD_EVENT_DID_BEGIN_EDITING,
  didEndEditing: binding.TOKEN_FIELD_EVENT_DID_END_EDITING
}

exports.TOKEN_STYLE = {
  DEFAULT: binding.TOKEN_FIELD_STYLE_DEFAULT,
  NONE: binding.TOKEN_FIELD_STYLE_NONE,
  ROUNDED: binding.TOKEN_FIELD_STYLE_ROUNDED,
  SQUARED: binding.TOKEN_FIELD_STYLE_SQUARED,
  PLAIN_SQUARED: binding.TOKEN_FIELD_STYLE_PLAIN_SQUARED
}
