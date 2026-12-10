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

  /** A `BezelStyle` constant. */
  bezelStyle: number

  bordered: boolean

  transparent: boolean

  showsBorderOnlyWhileMouseInside: boolean

  springLoaded: boolean

  hasDestructiveAction: boolean

  keyEquivalent: string

  keyEquivalentModifierMask: number

  /** `type` is a `Type` constant. */
  setButtonType(type: number): this

  setNextState(): this

  highlight(flag: boolean): this

  setPeriodicDelay(delay: number, interval: number): this

  getPeriodicDelay(): { delay: number; interval: number }

  contentTintColor: AppKitColor | null

  bezelColor: AppKitColor | null

  /** A `Control.CellImagePosition` constant. */
  imagePosition: number

  /** An `ImageScaling` constant. */
  imageScaling: number
}

declare class AppKitButton<M extends Record<keyof M, unknown[]> = AppKitButton.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Type: {
    readonly MomentaryLight: number
    readonly PushOnPushOff: number
    readonly Toggle: number
    readonly Switch: number
    readonly Radio: number
    readonly MomentaryChange: number
    readonly OnOff: number
    readonly MomentaryPushIn: number
    readonly Accelerator: number
    readonly MultiLevelAccelerator: number
  }

  static readonly BezelStyle: {
    readonly Push: number
    readonly FlexiblePush: number
    readonly Disclosure: number
    readonly Circular: number
    readonly HelpButton: number
    readonly SmallSquare: number
    readonly Toolbar: number
    readonly AccessoryBarAction: number
    readonly AccessoryBar: number
    readonly PushDisclosure: number
    readonly Badge: number
  }
}

declare namespace AppKitButton {
  export interface Events {
    mouseDown: [event: AppKitEvent]
    click: []
  }
}

export = AppKitButton
