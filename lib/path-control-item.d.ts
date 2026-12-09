import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import AppKitAttributedString = require('./attributed-string')
import AppKitImage = require('./image')

/** A path control item, as an `NSPathControlItem`. */
interface AppKitPathControlItem {
  title: string

  get image(): AppKitImage | null
  set image(value: Wrapper | null)

  readonly URL: URL | null

  get attributedTitle(): AppKitAttributedString
  set attributedTitle(value: Wrapper)

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitPathControlItem {
  constructor()
}

export = AppKitPathControlItem
