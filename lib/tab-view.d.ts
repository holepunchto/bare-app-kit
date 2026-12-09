import { Wrapper } from 'bare-foundation-registry'
import AppKitFont = require('./font')
import AppKitTabViewItem = require('./tab-view-item')
import AppKitView = require('./view')

/** A tab view, as an `NSTabView`. */
interface AppKitTabView<
  M extends Record<keyof M, unknown[]> = AppKitTabView.Events
> extends AppKitView<M> {
  /** A `Type` constant. */
  tabViewType: number

  /** A `TabPosition` constant. */
  tabPosition: number

  get font(): AppKitFont
  set font(value: Wrapper)

  readonly numberOfTabViewItems: number

  allowsTruncatedLabels: boolean

  drawsBackground: boolean

  controlSize: number

  /** A `Type` constant. */
  tabViewBorderType: number

  readonly contentRect: AppKitView.Rect

  readonly minimumSize: AppKitView.Size

  selectTabViewItemAtIndex(index: number): this

  tabViewItems: AppKitTabViewItem[]

  readonly selectedTabViewItem: AppKitTabViewItem | null

  indexOfTabViewItem(item: AppKitTabViewItem): number

  addTabViewItem(item: Wrapper): this

  insertTabViewItem(item: Wrapper, index: number): this

  removeTabViewItem(item: Wrapper): this
}

declare class AppKitTabView<M extends Record<keyof M, unknown[]> = AppKitTabView.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)

  static readonly Type: {
    readonly TopTabsBezelBorder: number
    readonly LeftTabsBezelBorder: number
    readonly BottomTabsBezelBorder: number
    readonly RightTabsBezelBorder: number
    readonly NoTabsBezelBorder: number
    readonly NoTabsLineBorder: number
    readonly NoTabsNoBorder: number
  }

  static readonly TabPosition: {
    readonly None: number
    readonly Top: number
    readonly Left: number
    readonly Bottom: number
    readonly Right: number
  }
}

declare namespace AppKitTabView {
  export interface Events {
    didSelectTabViewItem: [item: AppKitTabViewItem]
  }
}

export = AppKitTabView
