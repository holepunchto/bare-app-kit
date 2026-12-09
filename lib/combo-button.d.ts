import { Wrapper } from 'bare-foundation-registry'
import AppKitControl = require('./control')
import AppKitImage = require('./image')
import AppKitMenu = require('./menu')

/** A combo button, as an `NSComboButton`. */
interface AppKitComboButton<
  M extends Record<keyof M, unknown[]> = AppKitComboButton.Events
> extends AppKitControl<M> {
  title: string

  get image(): AppKitImage | null
  set image(value: Wrapper | null)

  imageScaling: number

  /** A `COMBO_BUTTON_STYLE` constant. */
  style: number

  get menu(): AppKitMenu
  set menu(value: Wrapper)
}

declare class AppKitComboButton<M extends Record<keyof M, unknown[]> = AppKitComboButton.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)
}

declare namespace AppKitComboButton {
  export interface Events {
    click: []
  }
}

export = AppKitComboButton
