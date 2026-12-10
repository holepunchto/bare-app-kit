import { tag, handle, Handle } from 'bare-foundation-registry'
import CoreAnimationDisplayLink = require('bare-core-animation/display-link')

/** A screen, as an `NSScreen`. */
interface AppKitScreen {
  /**
   * `displayLinkWithTarget:selector:`. A display link that follows the display of this object.
   * Its target and selector are the `tick` event of the display link. Needs macOS 14.
   */
  displayLinkWithTarget(): CoreAnimationDisplayLink

  readonly frame: { x: number; y: number; width: number; height: number }

  readonly visibleFrame: { x: number; y: number; width: number; height: number }

  readonly backingScaleFactor: number

  readonly localizedName: string | null

  readonly safeAreaInsets: { top: number; left: number; bottom: number; right: number }

  readonly maximumFramesPerSecond: number

  readonly minimumRefreshInterval: number

  readonly maximumRefreshInterval: number

  readonly displayUpdateGranularity: number

  readonly auxiliaryTopLeftArea: { x: number; y: number; width: number; height: number }

  readonly auxiliaryTopRightArea: { x: number; y: number; width: number; height: number }

  readonly maximumExtendedDynamicRangeColorComponentValue: number

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitScreen {
  protected constructor()

  static readonly mainScreen: AppKitScreen | null

  static readonly deepestScreen: AppKitScreen | null

  static readonly screens: AppKitScreen[]
}

export = AppKitScreen
