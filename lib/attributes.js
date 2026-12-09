const binding = require('../binding')
const { adopt } = require('./handle')
const { toURL, fromURL } = require('./url')
const wrap = require('./wrap')
const AppKitColor = require('./color')
const AppKitCursor = require('./cursor')
const AppKitFont = require('./font')
const AppKitParagraphStyle = require('./paragraph-style')

const KEY = (exports.KEY = {
  FONT: binding.ATTRIBUTED_STRING_KEY_FONT,
  PARAGRAPH_STYLE: binding.ATTRIBUTED_STRING_KEY_PARAGRAPH_STYLE,
  FOREGROUND_COLOR: binding.ATTRIBUTED_STRING_KEY_FOREGROUND_COLOR,
  BACKGROUND_COLOR: binding.ATTRIBUTED_STRING_KEY_BACKGROUND_COLOR,
  UNDERLINE_COLOR: binding.ATTRIBUTED_STRING_KEY_UNDERLINE_COLOR,
  STRIKETHROUGH_COLOR: binding.ATTRIBUTED_STRING_KEY_STRIKETHROUGH_COLOR,
  STROKE_COLOR: binding.ATTRIBUTED_STRING_KEY_STROKE_COLOR,
  CURSOR: binding.ATTRIBUTED_STRING_KEY_CURSOR,
  LIGATURE: binding.ATTRIBUTED_STRING_KEY_LIGATURE,
  KERN: binding.ATTRIBUTED_STRING_KEY_KERN,
  STRIKETHROUGH_STYLE: binding.ATTRIBUTED_STRING_KEY_STRIKETHROUGH_STYLE,
  UNDERLINE_STYLE: binding.ATTRIBUTED_STRING_KEY_UNDERLINE_STYLE,
  STROKE_WIDTH: binding.ATTRIBUTED_STRING_KEY_STROKE_WIDTH,
  BASELINE_OFFSET: binding.ATTRIBUTED_STRING_KEY_BASELINE_OFFSET,
  OBLIQUENESS: binding.ATTRIBUTED_STRING_KEY_OBLIQUENESS,
  EXPANSION: binding.ATTRIBUTED_STRING_KEY_EXPANSION,
  SUPERSCRIPT: binding.ATTRIBUTED_STRING_KEY_SUPERSCRIPT,
  TOOL_TIP: binding.ATTRIBUTED_STRING_KEY_TOOL_TIP,
  TEXT_EFFECT: binding.ATTRIBUTED_STRING_KEY_TEXT_EFFECT,
  LINK: binding.ATTRIBUTED_STRING_KEY_LINK
})

const KEYS = new Set(Object.values(KEY))

const WRAPPERS = {
  [KEY.FONT]: AppKitFont,
  [KEY.PARAGRAPH_STYLE]: AppKitParagraphStyle,
  [KEY.FOREGROUND_COLOR]: AppKitColor,
  [KEY.BACKGROUND_COLOR]: AppKitColor,
  [KEY.UNDERLINE_COLOR]: AppKitColor,
  [KEY.STRIKETHROUGH_COLOR]: AppKitColor,
  [KEY.STROKE_COLOR]: AppKitColor,
  [KEY.CURSOR]: AppKitCursor
}

exports.toAttributeValue = function toAttributeValue(name, value) {
  if (!KEYS.has(name)) throw new TypeError(`Unknown attribute '${name}'`)

  if (name === KEY.LINK) return fromURL(value)

  return name in WRAPPERS ? adopt(value) : value
}

exports.fromAttributeValue = function fromAttributeValue(name, value) {
  if (name === KEY.LINK) return toURL(value)

  return name in WRAPPERS ? wrap(WRAPPERS[name], value) : value
}

exports.unwrapAttributes = function unwrapAttributes(attributes) {
  const result = {}

  for (const [name, value] of Object.entries(attributes)) {
    result[name] = exports.toAttributeValue(name, value)
  }

  return result
}

exports.wrapAttributes = function wrapAttributes(attributes) {
  const result = {}

  for (const [name, value] of Object.entries(attributes)) {
    result[name] = exports.fromAttributeValue(name, value)
  }

  return result
}
