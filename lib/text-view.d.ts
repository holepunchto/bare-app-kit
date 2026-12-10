import { Wrapper } from 'bare-foundation-registry'
import FoundationMutableAttributedString = require('bare-foundation/mutable-attributed-string')
import AppKitColor = require('./color')
import AppKitText = require('./text')
import AppKitTextContainer = require('./text-container')

/** A text view, as an `NSTextView`. */
interface AppKitTextView<
  M extends Record<keyof M, unknown[]> = AppKitTextView.Events
> extends AppKitText<M> {
  /**
   * The answer to `textView:shouldChangeTextInRange:replacementString:`, whether to replace the
   * text in the range with `string`. `null` answers `true`.
   */
  shouldChangeTextInRange: ((location: number, length: number, string: string) => boolean) | null

  get textContainer(): AppKitTextContainer | null
  set textContainer(value: AppKitTextContainer | null)

  get textContainerInset(): { width: number; height: number }
  set textContainerInset(value: { width: number; height: number })

  get insertionPointColor(): AppKitColor | null
  set insertionPointColor(value: Wrapper | null)

  allowsUndo: boolean

  allowsImageEditing: boolean

  allowsDocumentBackgroundColorChange: boolean

  displaysLinkToolTips: boolean

  usesFindBar: boolean

  usesFindPanel: boolean

  usesRuler: boolean

  usesInspectorBar: boolean

  incrementalSearchingEnabled: boolean

  continuousSpellCheckingEnabled: boolean

  grammarCheckingEnabled: boolean

  automaticSpellingCorrectionEnabled: boolean

  automaticQuoteSubstitutionEnabled: boolean

  automaticDashSubstitutionEnabled: boolean

  automaticTextReplacementEnabled: boolean

  automaticLinkDetectionEnabled: boolean

  smartInsertDeleteEnabled: boolean

  /** `insertText:replacementRange:`. A location of -1 replaces the selection. */
  insertText(string: string, location: number, length: number): this

  /** Changes to it show in the view. */
  readonly textStorage: FoundationMutableAttributedString

  scrollRangeToVisible(location: number, length: number): this

  didChangeText(): this

  alignLeft(): this

  alignCenter(): this

  alignRight(): this

  checkTextInDocument(): this
}

declare class AppKitTextView<M extends Record<keyof M, unknown[]> = AppKitTextView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)
  /** `initWithFrame:textContainer:`. */
  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    textContainer: AppKitTextContainer | null
  )
}

declare namespace AppKitTextView {
  export interface Events {
    didChange: []
    didBeginEditing: []
    didEndEditing: []
    didChangeSelection: []
    becomeFirstResponder: []
    viewWillDraw: []
  }
}

export = AppKitTextView
