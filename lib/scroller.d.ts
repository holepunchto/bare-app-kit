import AppKitControl = require('./control')

/** A scroller, as an `NSScroller`. */
interface AppKitScroller extends AppKitControl<{}> {}

declare class AppKitScroller {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  /** A `Style` constant. */
  static readonly preferredScrollerStyle: number

  static readonly Style: {
    readonly Legacy: number
    readonly Overlay: number
  }
}

export = AppKitScroller
