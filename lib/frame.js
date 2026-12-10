// A view is made with `init`, which takes nothing, or `initWithFrame:`, which
// takes the whole frame.
module.exports = function frame(args) {
  if (args.length === 0) return [0, 0, 0, 0]

  if (args.length !== 4) {
    throw new TypeError(`Expected nothing or a frame of 4 numbers, got ${args.length} arguments`)
  }

  return args
}
