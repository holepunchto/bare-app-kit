import AppKitEvent = require('./event')
import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import EventEmitter from 'bare-events'
import AppKitFont = require('./font')
import AppKitMenuItem = require('./menu-item')

/** A menu, as an `NSMenu`. */
interface AppKitMenu<
  M extends Record<keyof M, unknown[]> = AppKitMenu.Events
> extends EventEmitter<M> {
  title: string

  autoenablesItems: boolean

  minimumWidth: number

  showsStateColumn: boolean

  allowsContextMenuPlugIns: boolean

  readonly size: { width: number; height: number }

  readonly highlightedItem: AppKitMenuItem | null

  supermenu: AppKitMenu | null

  get font(): AppKitFont | null
  set font(value: Wrapper | null)

  readonly numberOfItems: number

  performActionForItemAtIndex(index: number): this

  cancelTracking(): this

  update(): this

  indexOfItemWithTitle(title: string): number

  indexOfItemWithTag(tag: number): number

  itemArray: AppKitMenuItem[]

  itemAtIndex(index: number): AppKitMenuItem | null

  indexOfItem(item: AppKitMenuItem): number

  addItem(item: Wrapper): this

  insertItem(item: Wrapper, index: number): this

  removeItem(item: Wrapper): this

  removeItemAtIndex(index: number): this

  removeAllItems(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitMenu<M extends Record<keyof M, unknown[]> = AppKitMenu.Events> {
  constructor()
  /** `initWithTitle:`. */
  constructor(title: string)

  static popUpContextMenu(menu: AppKitMenu, event: AppKitEvent, view: Wrapper): void
}

declare namespace AppKitMenu {
  export interface Events {
    willOpen: []
    didClose: []
  }
}

export = AppKitMenu
