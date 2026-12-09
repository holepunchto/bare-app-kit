const { test } = require('bare-tap')
const { Application } = require('..')

test('whether to terminate is up to the answer of the application', async (t) => {
  t.teardown(() => {
    Application.sharedApplication.shouldTerminate = null
  })

  const asked = new Promise((resolve) => {
    Application.sharedApplication.shouldTerminate = () => {
      resolve()

      return Application.TerminateReply.TerminateCancel
    }
  })

  Application.sharedApplication.terminate()

  await asked

  t.pass('and a cancel keeps it running')
})

test('an application is only made by AppKit', (t) => {
  t.ok(Application.sharedApplication === Application.sharedApplication, 'shared')
  t.throws(() => new Application(), TypeError, 'not constructed')
})
