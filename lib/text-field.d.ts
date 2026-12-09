import { Wrapper } from 'bare-foundation-registry'
import FoundationAttributedString = require('bare-foundation/attributed-string')
import AppKitColor = require('./color')
import AppKitControl = require('./control')

/** A text field, as an `NSTextField`. */
interface AppKitTextField<
  M extends Record<keyof M, unknown[]> = AppKitTextField.Events
> extends AppKitControl<M> {
  placeholderString: string | null

  get placeholderAttributedString(): FoundationAttributedString | null
  set placeholderAttributedString(value: Wrapper | null)

  get textColor(): AppKitColor | null
  set textColor(value: Wrapper | null)

  get backgroundColor(): AppKitColor | null
  set backgroundColor(value: Wrapper | null)

  bordered: boolean

  bezeled: boolean

  editable: boolean

  selectable: boolean

  drawsBackground: boolean

  /** A `BezelStyle` constant. */
  bezelStyle: number

  maximumNumberOfLines: number

  preferredMaxLayoutWidth: number

  /**
   * The answer to `textView:shouldChangeTextInRange:replacementString:`, whether to replace the
   * text in the range with `string`. `null` answers `true`.
   */
  shouldChangeTextInRange: ((location: number, length: number, string: string) => boolean) | null

  selectText(): this
}

declare class AppKitTextField<M extends Record<keyof M, unknown[]> = AppKitTextField.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly BezelStyle: {
    readonly SquareBezel: number
    readonly RoundedBezel: number
  }
}

declare namespace AppKitTextField {
  export interface Events {
    change: []
    didChange: []
    didBeginEditing: []
    didEndEditing: []
    becomeFirstResponder: []
    resignFirstResponder: []
    didChangeSelection: []
    viewWillDraw: []
  }
}

export = AppKitTextField
