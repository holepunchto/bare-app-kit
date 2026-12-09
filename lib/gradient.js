const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const observe = require('./events')
const wrap = require('./wrap')
const { WRAP } = wrap
const EventEmitter = require('bare-events')
const AppKitColor = require('./color')

module.exports = exports = class AppKitGradient extends EventEmitter {
  constructor(...args) {
    super()

    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)

    observe(this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  // `initWithColors:`.
  // `initWithColors:` and `initWithColors:atLocations:colorSpace:`.
  _init(colors, ...located) {
    if (located.length !== 0 && located.length !== 2) {
      throw new TypeError(
        `Expected colors, or colors, locations and a color space, got ${located.length + 1} arguments`
      )
    }

    const tags = colors.map((color) => adopt(color))

    if (located.length === 0) return binding.gradientInit(tags)

    const [locations, colorSpace] = located

    return binding.gradientInit(tags, locations, adopt(colorSpace))
  }

  get numberOfColorStops() {
    return binding.gradientNumberOfColorStops(this._tag)
  }

  drawInRectAngle(x, y, width, height, angle) {
    binding.gradientDrawInRect(this._tag, x, y, width, height, angle)
    return this
  }

  drawInBezierPathAngle(path, angle) {
    binding.gradientDrawInPath(this._tag, adopt(path), angle)
    return this
  }

  interpolatedColorAtLocation(location) {
    return wrap(AppKitColor, binding.gradientInterpolatedColorAt(this._tag, location))
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitGradient }
    }
  }
}
