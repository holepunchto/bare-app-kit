const { test } = require('bare-tap')
const { Pasteboard } = require('..')

test('the owner of a pasteboard gives the data once it is asked for', (t) => {
  const pasteboard = Pasteboard.pasteboardWithUniqueName()

  const asked = []

  pasteboard.declareTypes([Pasteboard.Type.String], {
    provideDataForType(type) {
      asked.push(type)
      pasteboard.setString('lazy', type)
    }
  })

  t.deepStrictEqual(asked, [], 'not before')
  t.equal(pasteboard.stringForType(Pasteboard.Type.String), 'lazy', 'the data')
  t.deepStrictEqual(asked, [Pasteboard.Type.String], 'for the type')
})
