import { Wrapper } from 'bare-foundation-registry'
import AppKitPanel = require('./panel')
import UniformTypeIdentifiersType = require('bare-uniform-type-identifiers/type')
import AppKitView = require('./view')

/** A save panel, as an `NSSavePanel`. It reports no window events. */
interface AppKitSavePanel<M extends Record<keyof M, unknown[]> = {}> extends AppKitPanel<M> {
  readonly URL: URL | null

  get directoryURL(): URL | null
  set directoryURL(value: URL | string | null)

  nameFieldStringValue: string

  nameFieldLabel: string | null

  message: string | null

  prompt: string | null

  canCreateDirectories: boolean

  canSelectHiddenExtension: boolean

  showsHiddenFiles: boolean

  showsTagField: boolean

  extensionHidden: boolean

  treatsFilePackagesAsDirectories: boolean

  get accessoryView(): AppKitView | null
  set accessoryView(value: Wrapper | null)

  allowedContentTypes: UniformTypeIdentifiersType[]

  runModal(): number

  ok(): this

  cancel(): this

  validateVisibleColumns(): this
}

declare class AppKitSavePanel<M extends Record<keyof M, unknown[]> = {}> {
  /** `init`. */
  constructor()

  static savePanel(): AppKitSavePanel
}

export = AppKitSavePanel
