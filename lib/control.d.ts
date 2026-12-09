import AppKitAttributedString = require('./attributed-string')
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

  /** A `SIZE` constant. */
  controlSize: number

  stringValue: string

  get attributedStringValue(): AppKitAttributedString
  set attributedStringValue(value: AppKitAttributedString)

  intValue: number

  integerValue: number

  floatValue: number

  doubleValue: number

  sizeToFit(): this

  sizeThatFits(width: number, height: number): AppKitView.Size

  performClick(): this

  font: AppKitFont | null

  /** A `TEXT_ALIGNMENT` constant. */
  alignment: number

  /** A `LINE_BREAK_MODE` constant. */
  lineBreakMode: number

  usesSingleLineMode: boolean
}

declare class AppKitControl<M extends Record<keyof M, unknown[]> = AppKitView.Events> {
  protected constructor()

  static readonly SIZE: {
    readonly REGULAR: number
    readonly SMALL: number
    readonly MINI: number
    readonly LARGE: number
  }

  static readonly STATE_VALUE: {
    readonly MIXED: number
    readonly OFF: number
    readonly ON: number
  }

  static readonly CELL_IMAGE_POSITION: {
    readonly NO_IMAGE: number
    readonly IMAGE_ONLY: number
    readonly IMAGE_LEFT: number
    readonly IMAGE_RIGHT: number
    readonly IMAGE_BELOW: number
    readonly IMAGE_ABOVE: number
    readonly IMAGE_OVERLAPS: number
    readonly IMAGE_LEADING: number
    readonly IMAGE_TRAILING: number
  }
}

export = AppKitControl
