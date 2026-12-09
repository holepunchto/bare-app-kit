import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import EventEmitter from 'bare-events'
import AppKitButton = require('./button')
import AppKitMenu = require('./menu')

/** A status item, as an `NSStatusItem`. */
interface AppKitStatusItem extends EventEmitter<{}> {
  /** A number of points, `VARIABLE_STATUS_ITEM_LENGTH` or `SQUARE_STATUS_ITEM_LENGTH`. */
  length: number

  visible: boolean

  get menu(): AppKitMenu | null
  set menu(value: Wrapper | null)

  readonly button: AppKitButton | null

  readonly [tag]: number

  readonly [handle]: Handle
}

/** Made by `StatusBar.statusItemWithLength()`. */
declare class AppKitStatusItem {
  private constructor()
}

export = AppKitStatusItem
