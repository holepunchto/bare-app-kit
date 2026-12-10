const binding = require('../binding')

exports.CompositingOperation = {
  Clear: binding.GRAPHICS_CONTEXT_COMPOSITING_CLEAR,
  Copy: binding.GRAPHICS_CONTEXT_COMPOSITING_COPY,
  SourceOver: binding.GRAPHICS_CONTEXT_COMPOSITING_SOURCE_OVER,
  Multiply: binding.GRAPHICS_CONTEXT_COMPOSITING_MULTIPLY,
  Screen: binding.GRAPHICS_CONTEXT_COMPOSITING_SCREEN,
  Overlay: binding.GRAPHICS_CONTEXT_COMPOSITING_OVERLAY,
  Darken: binding.GRAPHICS_CONTEXT_COMPOSITING_DARKEN,
  Lighten: binding.GRAPHICS_CONTEXT_COMPOSITING_LIGHTEN
}

exports.UnderlineStyle = {
  None: binding.UNDERLINE_STYLE_NONE,
  Single: binding.UNDERLINE_STYLE_SINGLE,
  Thick: binding.UNDERLINE_STYLE_THICK,
  Double: binding.UNDERLINE_STYLE_DOUBLE,
  PatternDot: binding.UNDERLINE_STYLE_PATTERN_DOT,
  PatternDash: binding.UNDERLINE_STYLE_PATTERN_DASH,
  ByWord: binding.UNDERLINE_STYLE_BY_WORD
}

exports.ImageScaling = {
  ScaleProportionallyDown: binding.IMAGE_SCALING_PROPORTIONALLY_DOWN,
  ScaleAxesIndependently: binding.IMAGE_SCALING_AXES_INDEPENDENTLY,
  ScaleNone: binding.IMAGE_SCALING_NONE,
  ScaleProportionallyUpOrDown: binding.IMAGE_SCALING_PROPORTIONALLY_UP_OR_DOWN
}

exports.ComboButtonStyle = {
  Split: binding.COMBO_BUTTON_STYLE_SPLIT,
  Unified: binding.COMBO_BUTTON_STYLE_UNIFIED
}

exports.TextAlignment = {
  Left: binding.TEXT_ALIGNMENT_LEFT,
  Right: binding.TEXT_ALIGNMENT_RIGHT,
  Center: binding.TEXT_ALIGNMENT_CENTER,
  Justified: binding.TEXT_ALIGNMENT_JUSTIFIED,
  Natural: binding.TEXT_ALIGNMENT_NATURAL
}

exports.LineBreakMode = {
  ByWordWrapping: binding.LINE_BREAK_MODE_WORD_WRAPPING,
  ByCharWrapping: binding.LINE_BREAK_MODE_CHAR_WRAPPING,
  ByClipping: binding.LINE_BREAK_MODE_CLIPPING,
  ByTruncatingHead: binding.LINE_BREAK_MODE_TRUNCATING_HEAD,
  ByTruncatingTail: binding.LINE_BREAK_MODE_TRUNCATING_TAIL,
  ByTruncatingMiddle: binding.LINE_BREAK_MODE_TRUNCATING_MIDDLE
}

exports.ImageInterpolation = {
  Default: binding.GRAPHICS_CONTEXT_INTERPOLATION_DEFAULT,
  None: binding.GRAPHICS_CONTEXT_INTERPOLATION_NONE,
  Low: binding.GRAPHICS_CONTEXT_INTERPOLATION_LOW,
  Medium: binding.GRAPHICS_CONTEXT_INTERPOLATION_MEDIUM,
  High: binding.GRAPHICS_CONTEXT_INTERPOLATION_HIGH
}

exports.ImageAlignment = {
  AlignCenter: binding.IMAGE_VIEW_ALIGNMENT_CENTER,
  AlignTop: binding.IMAGE_VIEW_ALIGNMENT_TOP,
  AlignTopLeft: binding.IMAGE_VIEW_ALIGNMENT_TOP_LEFT,
  AlignTopRight: binding.IMAGE_VIEW_ALIGNMENT_TOP_RIGHT,
  AlignLeft: binding.IMAGE_VIEW_ALIGNMENT_LEFT,
  AlignBottom: binding.IMAGE_VIEW_ALIGNMENT_BOTTOM,
  AlignBottomLeft: binding.IMAGE_VIEW_ALIGNMENT_BOTTOM_LEFT,
  AlignBottomRight: binding.IMAGE_VIEW_ALIGNMENT_BOTTOM_RIGHT,
  AlignRight: binding.IMAGE_VIEW_ALIGNMENT_RIGHT
}

exports.BorderType = {
  NoBorder: binding.SCROLL_VIEW_BORDER_TYPE_NONE,
  LineBorder: binding.SCROLL_VIEW_BORDER_TYPE_LINE,
  BezelBorder: binding.SCROLL_VIEW_BORDER_TYPE_BEZEL,
  GrooveBorder: binding.SCROLL_VIEW_BORDER_TYPE_GROOVE
}

exports.UserInterfaceLayoutOrientation = {
  Horizontal: binding.STACK_VIEW_ORIENTATION_HORIZONTAL,
  Vertical: binding.STACK_VIEW_ORIENTATION_VERTICAL
}

exports.WritingDirection = {
  Natural: binding.WRITING_DIRECTION_NATURAL,
  LeftToRight: binding.WRITING_DIRECTION_LEFT_TO_RIGHT,
  RightToLeft: binding.WRITING_DIRECTION_RIGHT_TO_LEFT
}

exports.FocusRingType = {
  Default: binding.VIEW_FOCUS_RING_TYPE_DEFAULT,
  None: binding.VIEW_FOCUS_RING_TYPE_NONE,
  Exterior: binding.VIEW_FOCUS_RING_TYPE_EXTERIOR
}

exports.TitlebarSeparatorStyle = {
  Automatic: binding.WINDOW_TITLEBAR_SEPARATOR_STYLE_AUTOMATIC,
  None: binding.WINDOW_TITLEBAR_SEPARATOR_STYLE_NONE,
  Line: binding.WINDOW_TITLEBAR_SEPARATOR_STYLE_LINE,
  Shadow: binding.WINDOW_TITLEBAR_SEPARATOR_STYLE_SHADOW
}

exports.VariableStatusItemLength = binding.STATUS_ITEM_LENGTH_VARIABLE

exports.SquareStatusItemLength = binding.STATUS_ITEM_LENGTH_SQUARE

// The keys of `NSAttributedString.Key` that AppKit declares.
exports.AttributedStringKey = {
  Font: binding.ATTRIBUTED_STRING_KEY_FONT,
  ParagraphStyle: binding.ATTRIBUTED_STRING_KEY_PARAGRAPH_STYLE,
  ForegroundColor: binding.ATTRIBUTED_STRING_KEY_FOREGROUND_COLOR,
  BackgroundColor: binding.ATTRIBUTED_STRING_KEY_BACKGROUND_COLOR,
  UnderlineColor: binding.ATTRIBUTED_STRING_KEY_UNDERLINE_COLOR,
  StrikethroughColor: binding.ATTRIBUTED_STRING_KEY_STRIKETHROUGH_COLOR,
  StrokeColor: binding.ATTRIBUTED_STRING_KEY_STROKE_COLOR,
  Cursor: binding.ATTRIBUTED_STRING_KEY_CURSOR,
  Ligature: binding.ATTRIBUTED_STRING_KEY_LIGATURE,
  Kern: binding.ATTRIBUTED_STRING_KEY_KERN,
  StrikethroughStyle: binding.ATTRIBUTED_STRING_KEY_STRIKETHROUGH_STYLE,
  UnderlineStyle: binding.ATTRIBUTED_STRING_KEY_UNDERLINE_STYLE,
  StrokeWidth: binding.ATTRIBUTED_STRING_KEY_STROKE_WIDTH,
  BaselineOffset: binding.ATTRIBUTED_STRING_KEY_BASELINE_OFFSET,
  Obliqueness: binding.ATTRIBUTED_STRING_KEY_OBLIQUENESS,
  Expansion: binding.ATTRIBUTED_STRING_KEY_EXPANSION,
  Superscript: binding.ATTRIBUTED_STRING_KEY_SUPERSCRIPT,
  ToolTip: binding.ATTRIBUTED_STRING_KEY_TOOL_TIP,
  TextEffect: binding.ATTRIBUTED_STRING_KEY_TEXT_EFFECT,
  Link: binding.ATTRIBUTED_STRING_KEY_LINK
}
