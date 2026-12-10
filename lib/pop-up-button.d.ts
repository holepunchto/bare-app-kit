import AppKitEvent = require('./event')
import { Wrapper } from 'bare-foundation-registry'
import AppKitButton = require('./button')
import AppKitMenu = require('./menu')

/** A pop up button, as an `NSPopUpButton`. */
interface AppKitPopUpButton<
  M extends Record<keyof M, unknown[]> = AppKitPopUpButton.Events
> extends AppKitButton<M> {
  pullsDown: boolean

  autoenablesItems: boolean

  /** An `NSRectEdge`, as the `RectEdge` constants of `bare-foundation` give it. */
  preferredEdge: number

  readonly numberOfItems: number

  readonly indexOfSelectedItem: number

  readonly titleOfSelectedItem: string | null

  get menu(): AppKitMenu | null
  set menu(value: Wrapper | null)

  readonly itemTitles: string[]

  addItemWithTitle(title: string): this

  addItemsWithTitles(titles: string[]): this

  insertItemWithTitle(title: string, index: number): this

  removeItemWithTitle(title: string): this

  removeItemAtIndex(index: number): this

  removeAllItems(): this

  selectItemAtIndex(index: number): this

  selectItemWithTitle(title: string): this

  itemTitleAtIndex(index: number): string | null

  indexOfItemWithTitle(title: string): number

  synchronizeTitleAndSelectedItem(): this
}

declare class AppKitPopUpButton<M extends Record<keyof M, unknown[]> = AppKitPopUpButton.Events> {
  constructor()
  /** `initWithFrame:`. */
  constructor(x: number, y: number, width: number, height: number)
  /** `initWithFrame:pullsDown:`. */
  constructor(x: number, y: number, width: number, height: number, pullsDown: boolean)
}

declare namespace AppKitPopUpButton {
  export interface Events {
    mouseDown: [event: AppKitEvent]
    change: []
  }
}

export = AppKitPopUpButton
