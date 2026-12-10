import { tag, handle, Handle } from 'bare-foundation-registry'

/** A color space, as an `NSColorSpace`. */
interface AppKitColorSpace {
  readonly localizedName: string | null

  readonly numberOfColorComponents: number

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitColorSpace {
  private constructor()

  static readonly sRGBColorSpace: AppKitColorSpace
  static readonly extendedSRGBColorSpace: AppKitColorSpace
  static readonly displayP3ColorSpace: AppKitColorSpace
  static readonly genericRGBColorSpace: AppKitColorSpace
  static readonly deviceRGBColorSpace: AppKitColorSpace
  static readonly genericGrayColorSpace: AppKitColorSpace
  static readonly deviceGrayColorSpace: AppKitColorSpace
}

export = AppKitColorSpace
