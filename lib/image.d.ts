import { tag, handle, Handle } from 'bare-foundation-registry'

/** An image, as an `NSImage`. */
interface AppKitImage {
  get size(): { width: number; height: number }
  set size(value: { width: number; height: number })

  template: boolean

  name(): string | null

  setName(name: string | null): boolean

  readonly valid: boolean

  cacheMode: number

  resizingMode: number

  get alignmentRect(): { x: number; y: number; width: number; height: number }
  set alignmentRect(value: { x: number; y: number; width: number; height: number })

  matchesOnMultipleResolution: boolean

  prefersColorMatch: boolean

  lockFocus(): this

  unlockFocus(): this

  drawInRect(x: number, y: number, width: number, height: number): this

  /** `operation` is a `COMPOSITING_OPERATION` constant. */
  drawAtPoint(
    x: number,
    y: number,
    fromX: number,
    fromY: number,
    fromWidth: number,
    fromHeight: number,
    operation: number,
    fraction: number
  ): this

  readonly TIFFRepresentation: ArrayBuffer | null

  recommendedLayerContentsScale(scale: number): number

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitImage {
  /** `initWithSize:`. */
  constructor(width: number, height: number)

  static initWithContentsOfFile(path: string): AppKitImage | null

  static imageNamed(name: string): AppKitImage | null

  static imageWithSystemSymbolNameAccessibilityDescription(
    name: string,
    description: string | null
  ): AppKitImage | null
}

export = AppKitImage
