import AppKitSavePanel = require('./save-panel')

/** An open panel, as an `NSOpenPanel`. */
interface AppKitOpenPanel extends AppKitSavePanel<{}> {
  readonly URLs: URL[]

  canChooseFiles: boolean

  canChooseDirectories: boolean

  allowsMultipleSelection: boolean

  resolvesAliases: boolean
}

declare class AppKitOpenPanel {
  /** `init`. */
  constructor()

  static openPanel(): AppKitOpenPanel
}

export = AppKitOpenPanel
