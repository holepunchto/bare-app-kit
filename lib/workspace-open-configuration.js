const { WRAP } = require('./wrap')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const wrap = require('./wrap')

module.exports = exports = class AppKitWorkspaceOpenConfiguration {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? binding.workspaceOpenConfigurationInit() : tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  static configuration() {
    return wrap(AppKitWorkspaceOpenConfiguration, binding.workspaceOpenConfigurationConfiguration())
  }

  get activates() {
    return binding.workspaceOpenConfigurationActivates(this._tag)
  }

  set activates(activates) {
    binding.workspaceOpenConfigurationActivates(this._tag, activates)
  }

  get hides() {
    return binding.workspaceOpenConfigurationHides(this._tag)
  }

  set hides(hides) {
    binding.workspaceOpenConfigurationHides(this._tag, hides)
  }

  get promptsUserIfNeeded() {
    return binding.workspaceOpenConfigurationPromptsUserIfNeeded(this._tag)
  }

  set promptsUserIfNeeded(promptsUserIfNeeded) {
    binding.workspaceOpenConfigurationPromptsUserIfNeeded(this._tag, promptsUserIfNeeded)
  }

  get addsToRecentItems() {
    return binding.workspaceOpenConfigurationAddsToRecentItems(this._tag)
  }

  set addsToRecentItems(addsToRecentItems) {
    binding.workspaceOpenConfigurationAddsToRecentItems(this._tag, addsToRecentItems)
  }

  get createsNewApplicationInstance() {
    return binding.workspaceOpenConfigurationCreatesNewApplicationInstance(this._tag)
  }

  set createsNewApplicationInstance(createsNewApplicationInstance) {
    binding.workspaceOpenConfigurationCreatesNewApplicationInstance(
      this._tag,
      createsNewApplicationInstance
    )
  }

  get arguments() {
    return binding.workspaceOpenConfigurationArguments(this._tag)
  }

  set arguments(args) {
    binding.workspaceOpenConfigurationArguments(this._tag, args)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitWorkspaceOpenConfiguration },

      activates: this.activates,
      hides: this.hides,
      arguments: this.arguments
    }
  }
}
