import { tag, handle, Handle } from 'bare-foundation-registry'

/** A font descriptor, as an `NSFontDescriptor`. */
interface AppKitFontDescriptor {
  /** `SymbolicTraits` flags combined with `|`. */
  readonly symbolicTraits: number

  fontDescriptorWithSymbolicTraits(traits: number): AppKitFontDescriptor | null

  fontDescriptorWithFamily(family: string): AppKitFontDescriptor | null

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitFontDescriptor {
  protected constructor()

  static readonly SymbolicTraits: {
    readonly Italic: number
    readonly Bold: number
    readonly Expanded: number
    readonly Condensed: number
    readonly MonoSpace: number
  }
}

export = AppKitFontDescriptor
