import { Wrapper } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitPanel = require('./panel')
import AppKitView = require('./view')

/** A color panel, as an `NSColorPanel`. */
interface AppKitColorPanel extends AppKitPanel<AppKitPanel.Events> {
  get color(): AppKitColor
  set color(value: Wrapper)

  /** A `MODE` constant. */
  mode: number

  showsAlpha: boolean

  continuous: boolean

  get accessoryView(): AppKitView | null
  set accessoryView(value: Wrapper | null)
}

declare class AppKitColorPanel {
  private constructor()

  static readonly sharedColorPanel: AppKitColorPanel

  static readonly MODE: {
    readonly GRAY: number
    readonly RGB: number
    readonly CMYK: number
    readonly HSB: number
    readonly CUSTOM_PALETTE: number
    readonly COLOR_LIST: number
    readonly WHEEL: number
    readonly CRAYON: number
  }
}

export = AppKitColorPanel
