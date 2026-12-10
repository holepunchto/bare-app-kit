import FoundationAttributedString = require('bare-foundation/attributed-string')
import AppKitCell = require('./cell')
import AppKitFont = require('./font')
import AppKitText = require('./text')
import AppKitView = require('./view')

/** A control, as an `NSControl`. */
interface AppKitControl<
  M extends Record<keyof M, unknown[]> = AppKitView.Events
> extends AppKitView<M> {
  get cell(): AppKitCell | null
  set cell(value: AppKitCell | null)

  currentEditor(): AppKitText | null

  enabled: boolean

  continuous: boolean

  ignoresMultiClick: boolean

  highlighted: boolean

  refusesFirstResponder: boolean

  tag: number

  /** A `Size` constant. */
  controlSize: number

  stringValue: string

  get attributedStringValue(): FoundationAttributedString
  set attributedStringValue(value: FoundationAttributedString)

  intValue: number

  integerValue: number

  floatValue: number

  doubleValue: number

  sizeToFit(): this

  sizeThatFits(width: number, height: number): AppKitView.Size

  performClick(): this

  font: AppKitFont | null

  /** A `TextAlignment` constant. */
  alignment: number

  /** A `LineBreakMode` constant. */
  lineBreakMode: number

  usesSingleLineMode: boolean
}

declare class AppKitControl<M extends Record<keyof M, unknown[]> = AppKitView.Events> {
  protected constructor()

  static readonly Size: {
    readonly Regular: number
    readonly Small: number
    readonly Mini: number
    readonly Large: number
  }

  static readonly StateValue: {
    readonly Mixed: number
    readonly Off: number
    readonly On: number
  }

  static readonly CellImagePosition: {
    readonly NoImage: number
    readonly ImageOnly: number
    readonly ImageLeft: number
    readonly ImageRight: number
    readonly ImageBelow: number
    readonly ImageAbove: number
    readonly ImageOverlaps: number
    readonly ImageLeading: number
    readonly ImageTrailing: number
  }
}

export = AppKitControl
