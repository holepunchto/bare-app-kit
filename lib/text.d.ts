import AppKitColor = require('./color')
import AppKitFont = require('./font')
import AppKitView = require('./view')

/** A text, as an `NSText`. */
interface AppKitText<
  M extends Record<keyof M, unknown[]> = AppKitView.Events
> extends AppKitView<M> {
  string: string

  editable: boolean

  selectable: boolean

  richText: boolean

  importsGraphics: boolean

  fieldEditor: boolean

  usesFontPanel: boolean

  drawsBackground: boolean

  readonly rulerVisible: boolean

  /** A `TEXT_ALIGNMENT` constant. */
  alignment: number

  /** A `WRITING_DIRECTION` constant. */
  baseWritingDirection: number

  sizeToFit(): this

  copy(): this

  cut(): this

  paste(): this

  delete(): this

  get selectedRange(): AppKitView.Range
  set selectedRange(value: { location: number; length: number })

  selectAll(): this

  font: AppKitFont | null

  textColor: AppKitColor | null

  backgroundColor: AppKitColor | null

  verticallyResizable: boolean

  horizontallyResizable: boolean

  get minSize(): AppKitView.Size
  set minSize(value: { width: number; height: number })

  get maxSize(): AppKitView.Size
  set maxSize(value: { width: number; height: number })
}

declare class AppKitText<M extends Record<keyof M, unknown[]> = AppKitView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)
}

export = AppKitText
