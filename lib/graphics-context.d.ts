import { tag, handle, Handle } from 'bare-foundation-registry'

/** A graphics context, as an `NSGraphicsContext`. */
interface AppKitGraphicsContext {
  shouldAntialias: boolean

  /** An `ImageInterpolation` constant. */
  imageInterpolation: number

  /** A `CompositingOperation` constant. */
  compositingOperation: number

  readonly flipped: boolean

  flushGraphics(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitGraphicsContext {
  protected constructor()

  static readonly currentContext: AppKitGraphicsContext | null

  static saveGraphicsState(): void

  static restoreGraphicsState(): void
}

export = AppKitGraphicsContext
