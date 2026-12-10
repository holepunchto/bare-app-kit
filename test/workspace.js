const { test } = require('bare-tap')
const { TypeImage } = require('bare-uniform-type-identifiers')
const { Image, SavePanel, Workspace, WorkspaceOpenConfiguration } = require('..')

test('rejects paths and URLs with a NUL', (t) => {
  const path = '/Applications/Missing.app\0.txt'

  t.throws(() => Workspace.sharedWorkspace.openURL('https://attacker.example\0.trusted.example'))
  t.throws(() => Workspace.sharedWorkspace.isFilePackageAtPath(path), TypeError)
  t.throws(() => Workspace.sharedWorkspace.iconForFile(path), TypeError)
  t.throws(() => Image.initWithContentsOfFile(path), TypeError)
})

test('a URL comes back as a URL', (t) => {
  const url = Workspace.sharedWorkspace.URLForApplicationWithBundleIdentifier('com.apple.finder')

  t.ok(url instanceof URL)
  t.equal(url.protocol, 'file:')
  t.ok(
    Workspace.sharedWorkspace.isFilePackageAtPath(url.pathname),
    'that points at the application'
  )
})

test('a content type keeps its wrapper across addons', (t) => {
  const panel = SavePanel.savePanel()

  panel.allowedContentTypes = [TypeImage]

  t.ok(panel.allowedContentTypes[0] === TypeImage, 'the same wrapper')
  t.ok(
    Workspace.sharedWorkspace.iconForContentType(TypeImage) instanceof Image,
    'and AppKit takes it'
  )
})

test('a save panel is a window', (t) => {
  const panel = SavePanel.savePanel()

  panel.title = 'Export'

  t.equal(panel.title, 'Export')
})

test('a workspace is only made by AppKit', (t) => {
  t.ok(Workspace.sharedWorkspace === Workspace.sharedWorkspace, 'shared')
  t.throws(() => new Workspace(), TypeError, 'not constructed')
})

test('makes a save panel and an open configuration with init', (t) => {
  const panel = new SavePanel()
  const configuration = new WorkspaceOpenConfiguration()

  panel.nameFieldStringValue = 'Untitled'
  configuration.activates = false

  t.equal(panel.nameFieldStringValue, 'Untitled', 'panel')
  t.equal(configuration.activates, false, 'configuration')
})

test('opening an application that is missing rejects with its error', async (t) => {
  const configuration = new WorkspaceOpenConfiguration()

  configuration.activates = false
  configuration.promptsUserIfNeeded = false

  t.equal(configuration.promptsUserIfNeeded, false, 'without a prompt')

  const err = await Workspace.sharedWorkspace
    .openApplicationAtURL('file:///Applications/Missing.app', configuration)
    .then(
      () => null,
      (err) => err
    )

  t.ok(err instanceof Error, 'an error')
  t.equal(typeof err.code, 'number', 'with a code')
  t.equal(typeof err.domain, 'string', 'and a domain')
})
