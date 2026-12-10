import { tag, handle, Handle } from 'bare-foundation-registry'

/** A running application, as an `NSRunningApplication`. */
interface AppKitRunningApplication {
  readonly processIdentifier: number

  readonly bundleIdentifier: string | null

  readonly localizedName: string | null

  readonly bundleURL: URL | null

  readonly terminated: boolean

  readonly active: boolean

  terminate(): boolean

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitRunningApplication {
  private constructor()
}

export = AppKitRunningApplication
