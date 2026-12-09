import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import EventEmitter from 'bare-events'
import AppKitImage = require('./image')
import AppKitMenuItem = require('./menu-item')
import AppKitView = require('./view')

/** A toolbar item, as an `NSToolbarItem`. */
interface AppKitToolbarItem<
  M extends Record<keyof M, unknown[]> = AppKitToolbarItem.Events
> extends EventEmitter<M> {
  readonly itemIdentifier: string | null

  label: string

  paletteLabel: string

  toolTip: string | null

  title: string

  tag: number

  enabled: boolean

  bordered: boolean

  navigational: boolean

  autovalidates: boolean

  readonly visible: boolean

  /** A `VISIBILITY_PRIORITY` constant. */
  visibilityPriority: number

  get image(): AppKitImage | null
  set image(value: Wrapper | null)

  get view(): AppKitView | null
  set view(value: Wrapper | null)

  get menuFormRepresentation(): AppKitMenuItem | null
  set menuFormRepresentation(value: Wrapper | null)

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitToolbarItem<M extends Record<keyof M, unknown[]> = AppKitToolbarItem.Events> {
  /** `initWithItemIdentifier:`. */
  constructor(identifier: string)

  static readonly VISIBILITY_PRIORITY: {
    readonly STANDARD: number
    readonly LOW: number
    readonly HIGH: number
    readonly USER: number
  }

  static readonly IDENTIFIER: {
    readonly SPACE: string
    readonly FLEXIBLE_SPACE: string
    readonly TOGGLE_SIDEBAR: string
    readonly SIDEBAR_TRACKING_SEPARATOR: string
    readonly PRINT: string
    readonly SHOW_COLORS: string
    readonly SHOW_FONTS: string
    readonly CLOUD_SHARING: string
  }
}

declare namespace AppKitToolbarItem {
  export interface Events {
    click: []
  }
}

export = AppKitToolbarItem
