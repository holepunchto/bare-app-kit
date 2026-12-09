const { test } = require('bare-tap')
const { Pasteboard } = require('..')

test('the owner of a pasteboard gives the data once it is asked for', (t) => {
  const pasteboard = Pasteboard.pasteboardWithUniqueName()
  const { STRING } = Pasteboard.TYPE

  const asked = []

  pasteboard.declareTypes([STRING], {
    provideDataForType(type) {
      asked.push(type)
      pasteboard.setString('lazy', type)
    }
  })

  t.deepStrictEqual(asked, [], 'not before')
  t.equal(pasteboard.stringForType(STRING), 'lazy', 'the data')
  t.deepStrictEqual(asked, [STRING], 'for the type')
})
