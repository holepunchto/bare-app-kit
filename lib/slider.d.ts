import AppKitControl = require('./control')

/** A slider, as an `NSSlider`. */
interface AppKitSlider<
  M extends Record<keyof M, unknown[]> = AppKitSlider.Events
> extends AppKitControl<M> {
  minValue: number

  maxValue: number

  altIncrementValue: number

  readonly knobThickness: number

  vertical: boolean

  /** A `Type` constant. */
  sliderType: number

  numberOfTickMarks: number

  /** A `TickMarkPosition` constant. */
  tickMarkPosition: number

  allowsTickMarkValuesOnly: boolean

  tickMarkValueAtIndex(index: number): number

  closestTickMarkValueToValue(value: number): number
}

declare class AppKitSlider<M extends Record<keyof M, unknown[]> = AppKitSlider.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Type: {
    readonly Linear: number
    readonly Circular: number
  }

  static readonly TickMarkPosition: {
    readonly Below: number
    readonly Above: number
    readonly Leading: number
    readonly Trailing: number
  }
}

declare namespace AppKitSlider {
  export interface Events {
    change: []
  }
}

export = AppKitSlider
