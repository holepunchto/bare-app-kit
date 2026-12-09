import AppKitEvent = require('./event')
import AppKitColor = require('./color')
import AppKitControl = require('./control')

/** A button, as an `NSButton`. */
interface AppKitButton<
  M extends Record<keyof M, unknown[]> = AppKitButton.Events
> extends AppKitControl<M> {
  title: string | null

  alternateTitle: string | null

  state: number

  allowsMixedState: boolean

  /** A `BEZEL_STYLE` constant. */
  bezelStyle: number

  bordered: boolean

  transparent: boolean

  showsBorderOnlyWhileMouseInside: boolean

  springLoaded: boolean

  hasDestructiveAction: boolean

  keyEquivalent: string

  keyEquivalentModifierMask: number

  /** `type` is a `TYPE` constant. */
  setButtonType(type: number): this

  setNextState(): this

  highlight(flag: boolean): this

  setPeriodicDelay(delay: number, interval: number): this

  getPeriodicDelay(): { delay: number; interval: number }

  contentTintColor: AppKitColor | null

  bezelColor: AppKitColor | null

  /** A `Control.CELL_IMAGE_POSITION` constant. */
  imagePosition: number

  /** An `IMAGE_SCALING` constant. */
  imageScaling: number
}

declare class AppKitButton<M extends Record<keyof M, unknown[]> = AppKitButton.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly TYPE: {
    readonly MOMENTARY_LIGHT: number
    readonly PUSH_ON_PUSH_OFF: number
    readonly TOGGLE: number
    readonly SWITCH: number
    readonly RADIO: number
    readonly MOMENTARY_CHANGE: number
    readonly ON_OFF: number
    readonly MOMENTARY_PUSH_IN: number
    readonly ACCELERATOR: number
    readonly MULTI_LEVEL_ACCELERATOR: number
  }

  static readonly BEZEL_STYLE: {
    readonly PUSH: number
    readonly FLEXIBLE_PUSH: number
    readonly DISCLOSURE: number
    readonly CIRCULAR: number
    readonly HELP_BUTTON: number
    readonly SMALL_SQUARE: number
    readonly TOOLBAR: number
    readonly ACCESSORY_BAR_ACTION: number
    readonly ACCESSORY_BAR: number
    readonly PUSH_DISCLOSURE: number
    readonly BADGE: number
  }
}

declare namespace AppKitButton {
  export interface Events {
    mouseDown: [event: AppKitEvent]
    click: []
  }
}

export = AppKitButton
