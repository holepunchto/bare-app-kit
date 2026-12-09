import { tag, handle, Handle } from 'bare-foundation-registry'

/** A pasteboard, as an `NSPasteboard`. */
interface AppKitPasteboard {
  readonly name: string | null

  readonly changeCount: number

  readonly types: string[]

  clearContents(): number

  /** `type` is a `TYPE` constant. */
  setString(string: string, type: string): boolean

  /** `type` is a `TYPE` constant. */
  stringForType(type: string): string | null

  /** `type` is a `TYPE` constant. */
  setData(data: ArrayBuffer | null, type: string): boolean

  /** `type` is a `TYPE` constant. */
  dataForType(type: string): ArrayBuffer | null

  availableTypeFromArray(types: string[]): string | null

  declareTypes(newTypes: string[], owner: AppKitPasteboard.Owner | null): number

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitPasteboard {
  protected constructor()

  static readonly generalPasteboard: AppKitPasteboard

  static pasteboardWithName(name: string): AppKitPasteboard

  static pasteboardWithUniqueName(): AppKitPasteboard

  static readonly TYPE: {
    readonly STRING: string
    readonly URL: string
    readonly FILE_URL: string
    readonly PNG: string
    readonly TIFF: string
    readonly PDF: string
    readonly RTF: string
    readonly HTML: string
    readonly COLOR: string
    readonly SOUND: string
  }
}

declare namespace AppKitPasteboard {
  /** An `NSPasteboardTypeOwner`, which gives the data of the types it declared once they are asked for. */
  export interface Owner {
    /** `pasteboard:provideDataForType:`. Set the data of the type on the pasteboard. */
    provideDataForType?(type: string): void

    /** `pasteboardChangedOwner:`. AppKit only says so when another application takes the pasteboard. */
    changedOwner?(): void
  }
}

export = AppKitPasteboard
