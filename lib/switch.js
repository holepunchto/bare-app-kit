const binding = require('../binding')
const AppKitControl = require('./control')
const frame = require('./frame')

module.exports = exports = class AppKitSwitch extends AppKitControl {
  _init(...args) {
    const [x, y, width, height] = frame(args)

    return binding.switchInit(x, y, width, height, this)
  }

  get state() {
    return binding.switchState(this._tag)
  }

  set state(state) {
    binding.switchState(this._tag, state)
  }

  _onviewwilldraw() {
    this.emit('viewWillDraw')
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitSwitch }
    }
  }

  _onchange() {
    this.emit('change')
  }
}

exports._events = {
  change: binding.SWITCH_EVENT_CHANGE,
  viewWillDraw: binding.SWITCH_EVENT_WILL_DRAW
}
