import { tag, handle, Handle } from 'bare-foundation-registry'

/** How to open an application, as an `NSWorkspaceOpenConfiguration`. */
interface AppKitWorkspaceOpenConfiguration {
  activates: boolean

  hides: boolean

  promptsUserIfNeeded: boolean

  addsToRecentItems: boolean

  createsNewApplicationInstance: boolean

  arguments: string[]

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitWorkspaceOpenConfiguration {
  /** `init`. */
  constructor()

  static configuration(): AppKitWorkspaceOpenConfiguration
}

export = AppKitWorkspaceOpenConfiguration
