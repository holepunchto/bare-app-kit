const Application = require('./lib/application')

// A test case closing its window must not take the app down with it, whatever
// the app would otherwise answer.
Application.sharedApplication.shouldTerminateAfterLastWindowClosed = () => false
