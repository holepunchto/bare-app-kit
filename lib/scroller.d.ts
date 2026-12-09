import AppKitControl = require('./control')

/** A scroller, as an `NSScroller`. */
interface AppKitScroller extends AppKitControl<{}> {}

declare class AppKitScroller {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  /** A `STYLE` constant. */
  static readonly preferredScrollerStyle: number

  static readonly STYLE: {
    readonly LEGACY: number
    readonly OVERLAY: number
  }
}

export = AppKitScroller
