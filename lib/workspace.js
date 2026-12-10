const binding = require('../binding')
const { adopt } = require('./handle')
const { toURL, fromURL } = require('./url')
const wrap = require('./wrap')
const AppKitImage = require('./image')
const AppKitRunningApplication = require('./running-application')
const { validateNoNullBytes } = require('./validate')

const SHARED = Symbol('shared')

let shared = null

module.exports = exports = class AppKitWorkspace {
  constructor(token) {
    if (token !== SHARED) {
      throw new TypeError(
        'Workspace cannot be instantiated directly, use Workspace.sharedWorkspace'
      )
    }
  }

  static get sharedWorkspace() {
    if (shared === null) shared = new AppKitWorkspace(SHARED)

    return shared
  }

  openURL(url) {
    return binding.workspaceOpenURL(fromURL(url))
  }

  activateFileViewerSelectingURLs(urls) {
    binding.workspaceActivateFileViewerSelectingURLs(urls.map(fromURL))
    return this
  }

  iconForFile(path) {
    validateNoNullBytes(path, 'path')

    return wrap(AppKitImage, binding.workspaceIconForFile(path))
  }

  iconForContentType(contentType) {
    return wrap(AppKitImage, binding.workspaceIconForContentType(adopt(contentType)))
  }

  URLForApplicationWithBundleIdentifier(bundleIdentifier) {
    return toURL(binding.workspaceURLForApplicationWithBundleIdentifier(bundleIdentifier))
  }

  URLForApplicationToOpenURL(url) {
    return toURL(binding.workspaceURLForApplicationToOpenURL(fromURL(url)))
  }

  isFilePackageAtPath(path) {
    validateNoNullBytes(path, 'path')

    return binding.workspaceIsFilePackageAtPath(path)
  }

  openApplicationAtURL(url, configuration) {
    const { promise, resolve, reject } = Promise.withResolvers()

    binding.workspaceOpenApplicationAtURL(
      fromURL(url),
      adopt(configuration),
      (application, error) => {
        if (error === null) resolve(wrap(AppKitRunningApplication, application))
        else reject(error)
      }
    )

    return promise
  }

  hideOtherApplications() {
    binding.workspaceHideOtherApplications()
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitWorkspace }
    }
  }
}
