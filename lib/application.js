const binding = require('../binding')
const { adopt } = require('./handle')
const retain = require('./retain')
const wrap = require('./wrap')
const AppKitAppearance = require('./appearance')
const AppKitEvent = require('./event')
const AppKitImage = require('./image')
const AppKitMenu = require('./menu')
const AppKitWindow = require('./window')

const SHARED = Symbol('shared')

let shared = null

module.exports = exports = class AppKitApplication {
  constructor(token) {
    if (token !== SHARED) {
      throw new TypeError(
        'Application cannot be instantiated directly, use Application.sharedApplication'
      )
    }

    this._mainMenu = null
    this._shouldTerminate = null
    this._shouldTerminateAfterLastWindowClosed = null
  }

  get shouldTerminate() {
    return this._shouldTerminate
  }

  set shouldTerminate(answer) {
    this._shouldTerminate = answer

    binding.applicationShouldTerminate(this, answer !== null)
  }

  get shouldTerminateAfterLastWindowClosed() {
    return this._shouldTerminateAfterLastWindowClosed
  }

  set shouldTerminateAfterLastWindowClosed(answer) {
    this._shouldTerminateAfterLastWindowClosed = answer

    binding.applicationShouldTerminateAfterLastWindowClosed(this, answer !== null)
  }

  static get sharedApplication() {
    if (shared === null) shared = new AppKitApplication(SHARED)

    return shared
  }

  replyToApplicationShouldTerminate(shouldTerminate) {
    binding.applicationReplyToApplicationShouldTerminate(shouldTerminate)
    return this
  }

  _shouldterminate() {
    return this._shouldTerminate()
  }

  _shouldterminateafterlastwindowclosed() {
    return this._shouldTerminateAfterLastWindowClosed()
  }

  get mainMenu() {
    return retain(this, '_mainMenu', AppKitMenu, binding.applicationMainMenu())
  }

  set mainMenu(mainMenu) {
    binding.applicationMainMenu(adopt(mainMenu))

    this._mainMenu = mainMenu
  }

  activationPolicy() {
    return binding.applicationActivationPolicy()
  }

  setActivationPolicy(activationPolicy) {
    return binding.applicationActivationPolicy(activationPolicy)
  }

  get presentationOptions() {
    return binding.applicationPresentationOptions()
  }

  set presentationOptions(presentationOptions) {
    binding.applicationPresentationOptions(presentationOptions)
  }

  get applicationIconImage() {
    return wrap(AppKitImage, binding.applicationApplicationIconImage())
  }

  set applicationIconImage(applicationIconImage) {
    binding.applicationApplicationIconImage(adopt(applicationIconImage))
  }

  get running() {
    return binding.applicationRunning()
  }

  get active() {
    return binding.applicationActive()
  }

  get hidden() {
    return binding.applicationHidden()
  }

  get mainWindow() {
    return wrap(AppKitWindow, binding.applicationMainWindow())
  }

  get keyWindow() {
    return wrap(AppKitWindow, binding.applicationKeyWindow())
  }

  get windowsMenu() {
    return wrap(AppKitMenu, binding.applicationWindowsMenu())
  }

  set windowsMenu(windowsMenu) {
    binding.applicationWindowsMenu(adopt(windowsMenu))
  }

  get servicesMenu() {
    return wrap(AppKitMenu, binding.applicationServicesMenu())
  }

  set servicesMenu(servicesMenu) {
    binding.applicationServicesMenu(adopt(servicesMenu))
  }

  get helpMenu() {
    return wrap(AppKitMenu, binding.applicationHelpMenu())
  }

  set helpMenu(helpMenu) {
    binding.applicationHelpMenu(adopt(helpMenu))
  }

  get effectiveAppearance() {
    return wrap(AppKitAppearance, binding.applicationEffectiveAppearance())
  }

  get appearance() {
    return wrap(AppKitAppearance, binding.applicationAppearance())
  }

  set appearance(appearance) {
    binding.applicationAppearance(adopt(appearance))
  }

  hide() {
    binding.applicationHide()
    return this
  }

  unhide() {
    binding.applicationUnhide()
    return this
  }

  unhideAllApplications() {
    binding.applicationUnhideAllApplications()
    return this
  }

  terminate() {
    binding.applicationTerminate()
    return this
  }

  arrangeInFront() {
    binding.applicationArrangeInFront()
    return this
  }

  requestUserAttention(type) {
    return binding.applicationRequestUserAttention(type)
  }

  cancelUserAttentionRequest(request) {
    binding.applicationCancelUserAttentionRequest(request)
    return this
  }

  get windows() {
    return binding.applicationWindows().map((tag) => wrap(AppKitWindow, tag))
  }

  get currentEvent() {
    return wrap(AppKitEvent, binding.eventCurrent())
  }

  postEvent(event, atStart = false) {
    binding.applicationPostEvent(adopt(event), atStart)
    return this
  }

  nextEventMatchingMask(mask, untilDate, inMode, dequeue) {
    return wrap(
      AppKitEvent,
      binding.applicationNextEventMatchingMask(
        mask,
        untilDate === null ? null : untilDate.getTime(),
        inMode,
        dequeue
      )
    )
  }

  setActivationPolicy(policy) {
    return binding.applicationSetActivationPolicy(policy)
  }

  activate() {
    binding.applicationActivate()
    return this
  }

  activateIgnoringOtherApps(flag) {
    binding.applicationActivateIgnoringOtherApps(flag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: AppKitApplication }
    }
  }
}

exports.TerminateReply = {
  TerminateCancel: binding.APPLICATION_TERMINATE_CANCEL,
  TerminateNow: binding.APPLICATION_TERMINATE_NOW,
  TerminateLater: binding.APPLICATION_TERMINATE_LATER
}

exports.ModalResponse = {
  OK: binding.MODAL_RESPONSE_OK,
  Cancel: binding.MODAL_RESPONSE_CANCEL,
  Stop: binding.MODAL_RESPONSE_STOP,
  Abort: binding.MODAL_RESPONSE_ABORT,
  Continue: binding.MODAL_RESPONSE_CONTINUE,
  AlertFirstButtonReturn: binding.MODAL_RESPONSE_FIRST_BUTTON,
  AlertSecondButtonReturn: binding.MODAL_RESPONSE_SECOND_BUTTON,
  AlertThirdButtonReturn: binding.MODAL_RESPONSE_THIRD_BUTTON
}
