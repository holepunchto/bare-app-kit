import AppKitControl = require('./control')

/** A level indicator, as an `NSLevelIndicator`. */
interface AppKitLevelIndicator<
  M extends Record<keyof M, unknown[]> = AppKitLevelIndicator.Events
> extends AppKitControl<M> {
  minValue: number

  maxValue: number

  warningValue: number

  criticalValue: number

  /** A `Style` constant. */
  levelIndicatorStyle: number

  numberOfTickMarks: number

  numberOfMajorTickMarks: number

  tickMarkPosition: number

  editable: boolean

  tickMarkValueAtIndex(index: number): number
}

declare class AppKitLevelIndicator<
  M extends Record<keyof M, unknown[]> = AppKitLevelIndicator.Events
> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Style: {
    readonly Relevancy: number
    readonly ContinuousCapacity: number
    readonly DiscreteCapacity: number
    readonly Rating: number
  }
}

declare namespace AppKitLevelIndicator {
  export interface Events {
    change: []
  }
}

export = AppKitLevelIndicator
