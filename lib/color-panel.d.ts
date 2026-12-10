import { Wrapper } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitPanel = require('./panel')
import AppKitView = require('./view')

/** A color panel, as an `NSColorPanel`. */
interface AppKitColorPanel extends AppKitPanel<AppKitPanel.Events> {
  get color(): AppKitColor
  set color(value: Wrapper)

  /** A `Mode` constant. */
  mode: number

  showsAlpha: boolean

  continuous: boolean

  get accessoryView(): AppKitView | null
  set accessoryView(value: Wrapper | null)
}

declare class AppKitColorPanel {
  private constructor()

  static readonly sharedColorPanel: AppKitColorPanel

  static readonly Mode: {
    readonly Gray: number
    readonly RGB: number
    readonly CMYK: number
    readonly HSB: number
    readonly CustomPalette: number
    readonly ColorList: number
    readonly Wheel: number
    readonly Crayon: number
  }
}

export = AppKitColorPanel
