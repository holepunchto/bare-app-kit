import { tag, handle, Handle } from 'bare-foundation-registry'

/** The layout of a collection view, as an `NSCollectionViewLayout`. */
interface AppKitCollectionViewLayout {
  invalidateLayout(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitCollectionViewLayout {
  protected constructor()
}

export = AppKitCollectionViewLayout
