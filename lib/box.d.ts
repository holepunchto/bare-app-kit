import { Wrapper } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitFont = require('./font')
import AppKitView = require('./view')

/** A box, as an `NSBox`. */
interface AppKitBox extends AppKitView<AppKitView.Events> {
  title: string

  /** A `TitlePosition` constant. */
  titlePosition: number

  /** A `Type` constant. */
  boxType: number

  borderWidth: number

  cornerRadius: number

  transparent: boolean

  get contentViewMargins(): { width: number; height: number }
  set contentViewMargins(value: { width: number; height: number })

  get contentView(): AppKitView | null
  set contentView(value: Wrapper | null)

  get fillColor(): AppKitColor
  set fillColor(value: Wrapper)

  get borderColor(): AppKitColor
  set borderColor(value: Wrapper)

  get titleFont(): AppKitFont
  set titleFont(value: Wrapper)

  sizeToFit(): this

  setFrameFromContentFrame(x: number, y: number, width: number, height: number): this
}

declare class AppKitBox {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Type: {
    readonly Primary: number
    readonly Separator: number
    readonly Custom: number
  }

  static readonly TitlePosition: {
    readonly NoTitle: number
    readonly AboveTop: number
    readonly AtTop: number
    readonly BelowTop: number
    readonly AboveBottom: number
    readonly AtBottom: number
    readonly BelowBottom: number
  }
}

export = AppKitBox
