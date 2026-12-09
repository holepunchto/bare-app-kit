import { tag, handle, Handle } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitCursor = require('./cursor')
import AppKitFont = require('./font')
import AppKitParagraphStyle = require('./paragraph-style')
import AppKitView = require('./view')
import AppKitMutableAttributedString = require('./mutable-attributed-string')

/** An attributed string, as an `NSAttributedString`. */
interface AppKitAttributedString {
  readonly string: string

  readonly length: number

  /**
   * `attributesAtIndex:effectiveRange:`. The attributes of the character at `location`, and the
   * range they cover.
   */
  attributesAtIndexEffectiveRange(location: number): {
    result: AppKitAttributedString.Attributes
    effectiveRange: { location: number; length: number }
  }

  attributedSubstringFromRange(location: number, length: number): AppKitAttributedString

  mutableCopy(): AppKitMutableAttributedString

  boundingRectWithSize(width: number, height: number, options: number): AppKitView.Rect

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitAttributedString {
  /** `initWithString:attributes:`, or `initWithString:` without attributes. */
  constructor(string: string, attributes?: AppKitAttributedString.Attributes)

  /** The attributes that cross, as their `NSAttributedStringKey`. Any other key throws. */
  static readonly KEY: {
    readonly FONT: 'NSFont'
    readonly PARAGRAPH_STYLE: 'NSParagraphStyle'
    readonly FOREGROUND_COLOR: 'NSColor'
    readonly BACKGROUND_COLOR: 'NSBackgroundColor'
    readonly UNDERLINE_COLOR: 'NSUnderlineColor'
    readonly STRIKETHROUGH_COLOR: 'NSStrikethroughColor'
    readonly STROKE_COLOR: 'NSStrokeColor'
    readonly CURSOR: 'NSCursor'
    readonly LIGATURE: 'NSLigature'
    readonly KERN: 'NSKern'
    readonly STRIKETHROUGH_STYLE: 'NSStrikethrough'
    readonly UNDERLINE_STYLE: 'NSUnderline'
    readonly STROKE_WIDTH: 'NSStrokeWidth'
    readonly BASELINE_OFFSET: 'NSBaselineOffset'
    readonly OBLIQUENESS: 'NSObliqueness'
    readonly EXPANSION: 'NSExpansion'
    readonly SUPERSCRIPT: 'NSSuperScript'
    readonly TOOL_TIP: 'NSToolTip'
    readonly TEXT_EFFECT: 'NSTextEffect'
    readonly LINK: 'NSLink'
  }
}

declare namespace AppKitAttributedString {
  export interface Attributes {
    NSFont?: AppKitFont | null
    NSParagraphStyle?: AppKitParagraphStyle | null
    NSColor?: AppKitColor | null
    NSBackgroundColor?: AppKitColor | null
    NSUnderlineColor?: AppKitColor | null
    NSStrikethroughColor?: AppKitColor | null
    NSStrokeColor?: AppKitColor | null
    NSCursor?: AppKitCursor | null
    NSLigature?: number
    NSKern?: number
    NSStrikethrough?: number
    NSUnderline?: number
    NSStrokeWidth?: number
    NSBaselineOffset?: number
    NSObliqueness?: number
    NSExpansion?: number
    NSSuperScript?: number
    NSToolTip?: string | null
    NSTextEffect?: string | null
    /** Read back as a `URL`. */
    NSLink?: URL | string | null
  }
}

export = AppKitAttributedString
