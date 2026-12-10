import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import AppKitButton = require('./button')
import AppKitImage = require('./image')
import AppKitView = require('./view')
import AppKitWindow = require('./window')

/** An alert, as an `NSAlert`. */
interface AppKitAlert {
  messageText: string

  informativeText: string

  /** A `Style` constant. */
  alertStyle: number

  showsHelp: boolean

  showsSuppressionButton: boolean

  helpAnchor: string | null

  get icon(): AppKitImage | null
  set icon(value: Wrapper | null)

  get accessoryView(): AppKitView | null
  set accessoryView(value: Wrapper | null)

  readonly suppressionButton: AppKitButton | null

  readonly window: AppKitWindow | null

  runModal(): number

  /** Resolves with the return code once the sheet ends. */
  beginSheetModalForWindow(sheetWindow: AppKitWindow): Promise<number>

  readonly buttons: AppKitButton[]

  addButtonWithTitle(title: string): AppKitButton

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitAlert {
  constructor()

  static readonly Style: {
    readonly Warning: number
    readonly Informational: number
    readonly Critical: number
  }
}

export = AppKitAlert
