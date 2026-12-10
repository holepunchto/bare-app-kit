import AppKitView = require('./view')

/** A progress indicator, as an `NSProgressIndicator`. */
interface AppKitProgressIndicator<
  M extends Record<keyof M, unknown[]> = AppKitProgressIndicator.Events
> extends AppKitView<M> {
  minValue: number

  maxValue: number

  doubleValue: number

  indeterminate: boolean

  /** A `Style` constant. */
  style: number

  controlSize: number

  usesThreadedAnimation: boolean

  displayedWhenStopped: boolean

  startAnimation(): this

  stopAnimation(): this

  incrementBy(delta: number): this

  sizeToFit(): this
}

declare class AppKitProgressIndicator<
  M extends Record<keyof M, unknown[]> = AppKitProgressIndicator.Events
> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Style: {
    readonly Bar: number
    readonly Spinning: number
  }
}

declare namespace AppKitProgressIndicator {
  export interface Events {
    viewWillDraw: []
  }
}

export = AppKitProgressIndicator
