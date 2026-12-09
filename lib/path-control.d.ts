import { Wrapper } from 'bare-foundation-registry'
import AppKitColor = require('./color')
import AppKitControl = require('./control')
import AppKitMenu = require('./menu')
import AppKitPathControlItem = require('./path-control-item')

/** A path control, as an `NSPathControl`. */
interface AppKitPathControl<
  M extends Record<keyof M, unknown[]> = AppKitPathControl.Events
> extends AppKitControl<M> {
  get URL(): URL | null
  set URL(value: URL | string | null)

  /** A `PATH_STYLE` constant. */
  pathStyle: number

  editable: boolean

  placeholderString: string | null

  get backgroundColor(): AppKitColor | null
  set backgroundColor(value: Wrapper | null)

  get allowedTypes(): string[]
  set allowedTypes(value: string[])

  get menu(): AppKitMenu | null
  set menu(value: Wrapper | null)

  pathItems: AppKitPathControlItem[]

  readonly clickedPathItem: AppKitPathControlItem | null
}

declare class AppKitPathControl<M extends Record<keyof M, unknown[]> = AppKitPathControl.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly PATH_STYLE: {
    readonly STANDARD: number
    readonly POP_UP: number
  }
}

declare namespace AppKitPathControl {
  export interface Events {
    change: []
  }
}

export = AppKitPathControl
