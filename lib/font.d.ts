import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import AppKitFontDescriptor = require('./font-descriptor')

/** A font, as an `NSFont`. */
interface AppKitFont {
  readonly fontDescriptor: AppKitFontDescriptor | null

  readonly fontName: string | null

  readonly familyName: string | null

  readonly displayName: string | null

  readonly pointSize: number

  readonly ascender: number

  readonly descender: number

  readonly capHeight: number

  readonly xHeight: number

  readonly leading: number

  readonly italicAngle: number

  readonly underlinePosition: number

  readonly underlineThickness: number

  readonly numberOfGlyphs: number

  readonly fixedPitch: boolean

  readonly boundingRectForFont: { x: number; y: number; width: number; height: number }

  readonly maximumAdvancement: { width: number; height: number }

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitFont {
  protected constructor()

  /** `weight` is a `Weight` constant. */
  static systemFontOfSize(size: number, weight?: number): AppKitFont

  static boldSystemFontOfSize(size: number): AppKitFont | null

  /** `weight` is a `Weight` constant. */
  static monospacedSystemFontOfSize(size: number, weight: number): AppKitFont | null

  /** `weight` is a `Weight` constant. */
  static monospacedDigitSystemFontOfSize(size: number, weight: number): AppKitFont | null

  static fontWithNameSize(name: string, size: number): AppKitFont | null

  static fontWithDescriptorSize(descriptor: Wrapper, size: number): AppKitFont | null

  static readonly Weight: {
    readonly UltraLight: number
    readonly Thin: number
    readonly Light: number
    readonly Regular: number
    readonly Medium: number
    readonly Semibold: number
    readonly Bold: number
    readonly Heavy: number
    readonly Black: number
  }
}

export = AppKitFont
