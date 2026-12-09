import { Wrapper } from 'bare-foundation-registry'
import AppKitClipView = require('./clip-view')
import AppKitColor = require('./color')
import AppKitView = require('./view')

/** A scroll view, as an `NSScrollView`. */
interface AppKitScrollView<
  M extends Record<keyof M, unknown[]> = AppKitScrollView.Events
> extends AppKitView<M> {
  get contentView(): AppKitClipView
  set contentView(value: Wrapper)

  reflectScrolledClipView(clipView: Wrapper): this

  get documentView(): AppKitView | null
  set documentView(value: Wrapper | null)

  hasVerticalScroller: boolean

  hasHorizontalScroller: boolean

  autohidesScrollers: boolean

  /** A `BORDER_TYPE` constant. */
  borderType: number

  /** A `Scroller.STYLE` constant. */
  scrollerStyle: number

  drawsBackground: boolean

  get backgroundColor(): AppKitColor
  set backgroundColor(value: Wrapper)

  allowsMagnification: boolean

  magnification: number

  /** A `SCROLL_ELASTICITY` constant. */
  horizontalScrollElasticity: number

  /** A `SCROLL_ELASTICITY` constant. */
  verticalScrollElasticity: number

  readonly contentSize: { width: number; height: number }

  readonly documentVisibleRect: { x: number; y: number; width: number; height: number }

  rulersVisible: boolean

  hasHorizontalRuler: boolean

  hasVerticalRuler: boolean

  scrollsDynamically: boolean

  lineScroll: number

  pageScroll: number

  horizontalLineScroll: number

  verticalLineScroll: number

  horizontalPageScroll: number

  verticalPageScroll: number

  automaticallyAdjustsContentInsets: boolean

  get contentInsets(): { top: number; left: number; bottom: number; right: number }
  set contentInsets(value: { top: number; left: number; bottom: number; right: number })

  get scrollerInsets(): { top: number; left: number; bottom: number; right: number }
  set scrollerInsets(value: { top: number; left: number; bottom: number; right: number })

  findBarPosition: number

  minMagnification: number

  maxMagnification: number

  flashScrollers(): this
}

declare class AppKitScrollView<M extends Record<keyof M, unknown[]> = AppKitScrollView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly SCROLL_ELASTICITY: {
    readonly AUTOMATIC: number
    readonly NONE: number
    readonly ALLOWED: number
  }
}

declare namespace AppKitScrollView {
  export interface Events {
    viewWillDraw: []
  }
}

export = AppKitScrollView
