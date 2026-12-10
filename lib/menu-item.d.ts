import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import EventEmitter from 'bare-events'
import FoundationAttributedString = require('bare-foundation/attributed-string')
import AppKitImage = require('./image')
import AppKitMenu = require('./menu')

/** A menu item, as an `NSMenuItem`. */
interface AppKitMenuItem<
  M extends Record<keyof M, unknown[]> = AppKitMenuItem.Events
> extends EventEmitter<M> {
  title: string

  enabled: boolean

  hidden: boolean

  state: number

  tag: number

  toolTip: string | null

  indentationLevel: number

  keyEquivalent: string

  keyEquivalentModifierMask: number

  get image(): AppKitImage | null
  set image(value: Wrapper | null)

  get submenu(): AppKitMenu | null
  set submenu(value: Wrapper | null)

  get attributedTitle(): FoundationAttributedString | null
  set attributedTitle(value: Wrapper | null)

  readonly separatorItem: boolean

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitMenuItem<M extends Record<keyof M, unknown[]> = AppKitMenuItem.Events> {
  constructor()
  /**
   * `initWithTitle:action:keyEquivalent:`. The action is the name of a
   * selector sent down the responder chain. Without one, the item emits
   * `click`.
   */
  constructor(title: string, action: string | null, keyEquivalent: string)

  static separatorItem(): AppKitMenuItem
}

declare namespace AppKitMenuItem {
  export interface Events {
    click: []
  }
}

export = AppKitMenuItem
