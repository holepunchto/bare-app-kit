import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import CoreGraphicsColor = require('bare-core-graphics/color')
import AppKitColorSpace = require('./color-space')

/** A color, as an `NSColor`. */
interface AppKitColor {
  readonly type: number

  /** Throws unless the color is component based. */
  readonly numberOfComponents: number

  highlightWithLevel(level: number): AppKitColor | null

  shadowWithLevel(level: number): AppKitColor | null

  colorWithSystemEffect(effect: number): AppKitColor | null

  readonly alphaComponent: number

  /** Throws unless the color is in an RGB color space. */
  readonly redComponent: number

  /** Throws unless the color is in an RGB color space. */
  readonly greenComponent: number

  /** Throws unless the color is in an RGB color space. */
  readonly blueComponent: number

  colorUsingColorSpace(colorSpace: AppKitColorSpace): AppKitColor | null

  /** The color as a Core Graphics color. */
  readonly CGColor: CoreGraphicsColor

  colorWithAlphaComponent(alpha: number): AppKitColor

  blendedColorWithFraction(fraction: number, color: Wrapper): AppKitColor

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitColor {
  protected constructor()

  static colorWithSRGBRed(red: number, green: number, blue: number, alpha: number): AppKitColor

  static colorWithHue(
    hue: number,
    saturation: number,
    brightness: number,
    alpha: number
  ): AppKitColor

  static colorWithWhite(white: number, alpha: number): AppKitColor

  static readonly blackColor: AppKitColor

  static readonly whiteColor: AppKitColor

  static readonly clearColor: AppKitColor

  static readonly labelColor: AppKitColor

  static readonly secondaryLabelColor: AppKitColor

  static readonly tertiaryLabelColor: AppKitColor

  static readonly quaternaryLabelColor: AppKitColor

  static readonly textColor: AppKitColor

  static readonly placeholderTextColor: AppKitColor

  static readonly selectedTextColor: AppKitColor

  static readonly textBackgroundColor: AppKitColor

  static readonly selectedTextBackgroundColor: AppKitColor

  static readonly linkColor: AppKitColor

  static readonly separatorColor: AppKitColor

  static readonly gridColor: AppKitColor

  static readonly headerTextColor: AppKitColor

  static readonly controlAccentColor: AppKitColor

  static readonly controlColor: AppKitColor

  static readonly controlBackgroundColor: AppKitColor

  static readonly controlTextColor: AppKitColor

  static readonly disabledControlTextColor: AppKitColor

  static readonly selectedControlColor: AppKitColor

  static readonly selectedControlTextColor: AppKitColor

  static readonly alternateSelectedControlTextColor: AppKitColor

  static readonly selectedContentBackgroundColor: AppKitColor

  static readonly unemphasizedSelectedContentBackgroundColor: AppKitColor

  static readonly windowBackgroundColor: AppKitColor

  static readonly windowFrameTextColor: AppKitColor

  static readonly underPageBackgroundColor: AppKitColor

  static readonly findHighlightColor: AppKitColor

  static readonly highlightColor: AppKitColor

  static readonly shadowColor: AppKitColor

  static readonly systemRedColor: AppKitColor

  static readonly systemOrangeColor: AppKitColor

  static readonly systemYellowColor: AppKitColor

  static readonly systemGreenColor: AppKitColor

  static readonly systemMintColor: AppKitColor

  static readonly systemTealColor: AppKitColor

  static readonly systemCyanColor: AppKitColor

  static readonly systemBlueColor: AppKitColor

  static readonly systemIndigoColor: AppKitColor

  static readonly systemPurpleColor: AppKitColor

  static readonly systemPinkColor: AppKitColor

  static readonly systemBrownColor: AppKitColor

  static readonly systemGrayColor: AppKitColor

  static colorWithPatternImage(image: Wrapper): AppKitColor | null

  /** Takes a Core Graphics color. */
  static colorWithCGColor(cgColor: Wrapper): AppKitColor | null
}

export = AppKitColor
