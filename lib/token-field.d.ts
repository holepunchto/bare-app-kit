import AppKitTextField = require('./text-field')

/** A token field, as an `NSTokenField`. */
interface AppKitTokenField<
  M extends Record<keyof M, unknown[]> = AppKitTokenField.Events
> extends AppKitTextField<M> {
  /** A `TokenStyle` constant. */
  tokenStyle: number

  completionDelay: number

  /** The tokens, each a string. */
  objectValue: string[]
}

declare class AppKitTokenField<M extends Record<keyof M, unknown[]> = AppKitTokenField.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly TokenStyle: {
    readonly Default: number
    readonly None: number
    readonly Rounded: number
    readonly Squared: number
    readonly PlainSquared: number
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
