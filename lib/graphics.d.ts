/** `NSBackingStoreType`. */
/** `NSWindowOrderingMode`. */
/** `NSCompositingOperation`. */
export const CompositingOperation: {
  readonly Clear: number
  readonly Copy: number
  readonly SourceOver: number
  readonly Multiply: number
  readonly Screen: number
  readonly Overlay: number
  readonly Darken: number
  readonly Lighten: number
}

/** `NSUnderlineStyle`. */
export const UnderlineStyle: {
  readonly None: number
  readonly Single: number
  readonly Thick: number
  readonly Double: number
  readonly PatternDot: number
  readonly PatternDash: number
  readonly ByWord: number
}

export const ImageScaling: {
  readonly ScaleProportionallyDown: number
  readonly ScaleAxesIndependently: number
  readonly ScaleNone: number
  readonly ScaleProportionallyUpOrDown: number
}

export const ComboButtonStyle: {
  readonly Split: number
  readonly Unified: number
}

export const TextAlignment: {
  readonly Left: number
  readonly Right: number
  readonly Center: number
  readonly Justified: number
  readonly Natural: number
}

export const LineBreakMode: {
  readonly ByWordWrapping: number
  readonly ByCharWrapping: number
  readonly ByClipping: number
  readonly ByTruncatingHead: number
  readonly ByTruncatingTail: number
  readonly ByTruncatingMiddle: number
}

export const ImageInterpolation: {
  readonly Default: number
  readonly None: number
  readonly Low: number
  readonly Medium: number
  readonly High: number
}

export const ImageAlignment: {
  readonly AlignCenter: number
  readonly AlignTop: number
  readonly AlignTopLeft: number
  readonly AlignTopRight: number
  readonly AlignLeft: number
  readonly AlignBottom: number
  readonly AlignBottomLeft: number
  readonly AlignBottomRight: number
  readonly AlignRight: number
}

export const BorderType: {
  readonly NoBorder: number
  readonly LineBorder: number
  readonly BezelBorder: number
  readonly GrooveBorder: number
}

export const UserInterfaceLayoutOrientation: {
  readonly Horizontal: number
  readonly Vertical: number
}

export const WritingDirection: {
  readonly Natural: number
  readonly LeftToRight: number
  readonly RightToLeft: number
}

export const FocusRingType: {
  readonly Default: number
  readonly None: number
  readonly Exterior: number
}

export const TitlebarSeparatorStyle: {
  readonly Automatic: number
  readonly None: number
  readonly Line: number
  readonly Shadow: number
}

export const VariableStatusItemLength: number

export const SquareStatusItemLength: number

/** The keys of `NSAttributedString.Key` that AppKit declares. */
export const AttributedStringKey: {
  readonly Font: 'NSFont'
  readonly ParagraphStyle: 'NSParagraphStyle'
  readonly ForegroundColor: 'NSColor'
  readonly BackgroundColor: 'NSBackgroundColor'
  readonly UnderlineColor: 'NSUnderlineColor'
  readonly StrikethroughColor: 'NSStrikethroughColor'
  readonly StrokeColor: 'NSStrokeColor'
  readonly Cursor: 'NSCursor'
  readonly Ligature: 'NSLigature'
  readonly Kern: 'NSKern'
  readonly StrikethroughStyle: 'NSStrikethrough'
  readonly UnderlineStyle: 'NSUnderline'
  readonly StrokeWidth: 'NSStrokeWidth'
  readonly BaselineOffset: 'NSBaselineOffset'
  readonly Obliqueness: 'NSObliqueness'
  readonly Expansion: 'NSExpansion'
  readonly Superscript: 'NSSuperScript'
  readonly ToolTip: 'NSToolTip'
  readonly TextEffect: 'NSTextEffect'
  readonly Link: 'NSLink'
}
