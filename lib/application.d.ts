import { Wrapper } from 'bare-foundation-registry'
import AppKitAppearance = require('./appearance')
import AppKitEvent = require('./event')
import AppKitImage = require('./image')
import AppKitMenu = require('./menu')
import AppKitWindow = require('./window')

/** An application, as an `NSApplication`. */
interface AppKitApplication {
  /**
   * The answer to `applicationShouldTerminate:`, a `TerminateReply` constant. `null` terminates
   * at once.
   */
  shouldTerminate: (() => number) | null

  /** The answer to `applicationShouldTerminateAfterLastWindowClosed:`. `null` answers `false`. */
  shouldTerminateAfterLastWindowClosed: (() => boolean) | null

  /** Answer a `TerminateReply.TerminateLater`. */
  replyToApplicationShouldTerminate(shouldTerminate: boolean): this

  mainMenu: AppKitMenu | null

  activationPolicy(): number

  setActivationPolicy(activationPolicy: number): boolean

  presentationOptions: number

  applicationIconImage: AppKitImage | null

  readonly running: boolean

  readonly active: boolean

  readonly hidden: boolean

  readonly mainWindow: AppKitWindow | null

  readonly keyWindow: AppKitWindow | null

  windowsMenu: AppKitMenu | null

  servicesMenu: AppKitMenu | null

  helpMenu: AppKitMenu | null

  readonly effectiveAppearance: AppKitAppearance | null

  appearance: AppKitAppearance | null

  hide(): this

  unhide(): this

  unhideAllApplications(): this

  terminate(): this

  arrangeInFront(): this

  requestUserAttention(type: number): number

  cancelUserAttentionRequest(request: number): this

  readonly windows: AppKitWindow[]

  readonly currentEvent: AppKitEvent | null

  /** Add `event` to the event queue, at the front if `atStart`. */
  postEvent(event: Wrapper, atStart?: boolean): this

  /**
   * The next event matching `mask`, a combination of `Mask` flags, waiting until `untilDate` for
   * one. A `null` date does not wait, and with `dequeue` false the event is left in the queue.
   * `mode` is a run loop mode and defaults to the default mode.
   */
  nextEventMatchingMask(
    mask: number,
    untilDate: Date | null,
    inMode: string,
    dequeue: boolean
  ): AppKitEvent | null

  setActivationPolicy(policy: number): boolean

  /** Requires macOS 14. */
  activate(): this

  activateIgnoringOtherApps(flag: boolean): this
}

declare class AppKitApplication {
  private constructor()

  /** The running application, which AppKit makes once. */
  static readonly sharedApplication: AppKitApplication

  static readonly TerminateReply: {
    readonly TerminateCancel: number
    readonly TerminateNow: number
    readonly TerminateLater: number
  }

  static readonly ModalResponse: {
    readonly OK: number
    readonly Cancel: number
    readonly Stop: number
    readonly Abort: number
    readonly Continue: number
    readonly AlertFirstButtonReturn: number
    readonly AlertSecondButtonReturn: number
    readonly AlertThirdButtonReturn: number
  }
}

export = AppKitApplication
