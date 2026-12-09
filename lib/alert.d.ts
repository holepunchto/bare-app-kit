import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'
import AppKitButton = require('./button')
import AppKitImage = require('./image')
import AppKitView = require('./view')
import AppKitWindow = require('./window')

/** An alert, as an `NSAlert`. */
interface AppKitAlert {
  messageText: string

  informativeText: string

  /** A `STYLE` constant. */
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

  beginSheetModalForWindow(
    sheetWindow: AppKitWindow,
    handler: ((returnCode: number) => void) | null
  ): this

  readonly buttons: AppKitButton[]

  addButtonWithTitle(title: string): AppKitButton

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class AppKitAlert {
  constructor()

  static readonly STYLE: {
    readonly WARNING: number
    readonly INFORMATIONAL: number
    readonly CRITICAL: number
  }
}

export = AppKitAlert
