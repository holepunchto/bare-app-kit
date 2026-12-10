const binding = require('../binding')

// Passed to a constructor in place of the arguments of its initializer, so
// that it wraps an object that already exists.
const WRAP = Symbol('bare.app-kit.wrap')

module.exports = exports = function wrap(Class, tag) {
  if (tag === null) return null

  return binding.wrapper(tag) || new Class(WRAP, tag)
}

exports.WRAP = WRAP
