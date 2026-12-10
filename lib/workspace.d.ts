import UniformTypeIdentifiersType = require('bare-uniform-type-identifiers/type')
import AppKitImage = require('./image')
import AppKitRunningApplication = require('./running-application')
import AppKitWorkspaceOpenConfiguration = require('./workspace-open-configuration')

/** Opens files, URLs and applications, as an `NSWorkspace`. */
interface AppKitWorkspace {
  openURL(url: URL | string): boolean

  activateFileViewerSelectingURLs(urls: (URL | string)[]): this

  iconForFile(path: string): AppKitImage

  iconForContentType(contentType: UniformTypeIdentifiersType): AppKitImage

  URLForApplicationWithBundleIdentifier(bundleIdentifier: string): URL | null

  URLForApplicationToOpenURL(url: URL | string): URL | null

  isFilePackageAtPath(path: string): boolean

  /**
   * Resolves with the application once it is open, or rejects with the `NSError` as an `Error` with
   * its `code` and `domain`.
   */
  openApplicationAtURL(
    url: URL | string,
    configuration: AppKitWorkspaceOpenConfiguration
  ): Promise<AppKitRunningApplication>

  hideOtherApplications(): this
}

declare class AppKitWorkspace {
  private constructor()

  static readonly sharedWorkspace: AppKitWorkspace
}

export = AppKitWorkspace
