import AppKitTextField = require('./text-field')

/** A token field, as an `NSTokenField`. */
interface AppKitTokenField<
  M extends Record<keyof M, unknown[]> = AppKitTokenField.Events
> extends AppKitTextField<M> {
  /** A `TOKEN_STYLE` constant. */
  tokenStyle: number

  completionDelay: number

  /** The tokens, each a string. */
  objectValue: string[]
}

declare class AppKitTokenField<M extends Record<keyof M, unknown[]> = AppKitTokenField.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly TOKEN_STYLE: {
    readonly DEFAULT: number
    readonly NONE: number
    readonly ROUNDED: number
    readonly SQUARED: number
    readonly PLAIN_SQUARED: number
  }
}

declare namespace AppKitTokenField {
  export interface Events {
    change: []
    didChange: []
    didBeginEditing: []
    didEndEditing: []
  }
}

export = AppKitTokenField
