const { test } = require('bare-tap')
const { Alert, Application } = require('..')
const { open, shown } = require('./helpers')

test('a sheet calls its handler with the button that ends it', async (t) => {
  const window = open(t, 300, 200, 1)

  await shown(window)

  const alert = new Alert()
  alert.addButtonWithTitle('OK')
  alert.addButtonWithTitle('Cancel')

  const returnCode = new Promise((resolve) => alert.beginSheetModalForWindow(window, resolve))

  alert.buttons[1].performClick()

  t.equal(await returnCode, Application.MODAL_RESPONSE.ALERT_SECOND_BUTTON_RETURN)
})
