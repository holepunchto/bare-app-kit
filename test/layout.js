const { test } = require('bare-tap')
const DisplayLink = require('bare-core-animation/display-link')
const RunLoop = require('bare-foundation/run-loop')
const { LayoutConstraint, View } = require('..')
const { open, afterAnimationFrame } = require('./helpers')

function constrain(content) {
  const child = new View()
  child.translatesAutoresizingMaskIntoConstraints = false

  content.addSubview(child)

  return child
}

function pin(content) {
  const child = constrain(content)

  LayoutConstraint.activateConstraints([
    child.topAnchor.constraintEqualToAnchorConstant(content.topAnchor, 10),
    child.leadingAnchor.constraintEqualToAnchorConstant(content.leadingAnchor, 20),
    child.trailingAnchor.constraintEqualToAnchorConstant(content.trailingAnchor, -20),
    child.heightAnchor.constraintEqualToConstant(50)
  ])

  return child
}

test('waits for a frame to be displayed', async (t) => {
  const window = open(t, 300, 200)

  const link = new DisplayLink(window)
  t.teardown(() => link.invalidate())

  let ticks = 0

  link.on('tick', () => ticks++)
  link.addToRunLoop(RunLoop.mainRunLoop, RunLoop.MODE.COMMON)

  await afterAnimationFrame()

  t.ok(ticks > 0)
})

test('lays out on the next frame', async (t) => {
  const window = open(t, 300, 200)

  const child = pin(window.contentView)

  t.deepStrictEqual(child.frame, { x: 0, y: 0, width: 0, height: 0 }, 'not before')

  await afterAnimationFrame()

  t.deepStrictEqual(child.frame, { x: 20, y: 140, width: 260, height: 50 }, 'after')
})

test('follows a resize', async (t) => {
  const window = open(t, 300, 200)

  const child = pin(window.contentView)

  await afterAnimationFrame()

  t.deepStrictEqual(child.frame, { x: 20, y: 140, width: 260, height: 50 }, 'before')

  window.setContentSize(400, 300)

  await afterAnimationFrame()

  t.deepStrictEqual(child.frame, { x: 20, y: 240, width: 360, height: 50 }, 'after')
})

test('follows a changed constant', async (t) => {
  const window = open(t, 300, 200)
  const content = window.contentView

  const child = constrain(content)

  const width = child.widthAnchor.constraintEqualToConstant(100)

  LayoutConstraint.activateConstraints([
    width,
    child.heightAnchor.constraintEqualToConstant(50),
    child.leadingAnchor.constraintEqualToAnchor(content.leadingAnchor),
    child.bottomAnchor.constraintEqualToAnchor(content.bottomAnchor)
  ])

  await afterAnimationFrame()

  width.constant = 150

  await afterAnimationFrame()

  t.deepStrictEqual(child.frame, { x: 0, y: 0, width: 150, height: 50 })
})

test('describes a constraint', (t) => {
  const a = new View()
  const b = new View()

  const constraint = a.widthAnchor.constraintEqualToAnchorMultiplier(b.widthAnchor, 0.5, 10)

  t.equal(constraint.multiplier, 0.5, 'multiplier')
  t.equal(constraint.constant, 10, 'constant')
  t.equal(constraint.relation, LayoutConstraint.LAYOUT_RELATION.EQUAL, 'relation')
  t.equal(constraint.priority, LayoutConstraint.LAYOUT_PRIORITY.REQUIRED, 'priority')
  t.equal(constraint.active, false, 'inactive')

  constraint.identifier = 'half'

  t.equal(constraint.identifier, 'half', 'identifier')

  t.equal(
    a.widthAnchor.constraintGreaterThanOrEqualToConstant(10).relation,
    LayoutConstraint.LAYOUT_RELATION.GREATER_THAN_OR_EQUAL,
    'greater than or equal'
  )
  t.equal(
    a.widthAnchor.constraintLessThanOrEqualToConstant(10).relation,
    LayoutConstraint.LAYOUT_RELATION.LESS_THAN_OR_EQUAL,
    'less than or equal'
  )
})

test('activates and deactivates', async (t) => {
  const window = open(t, 300, 200)
  const content = window.contentView

  const child = constrain(content)

  const narrow = child.widthAnchor.constraintEqualToConstant(100)
  const wide = child.widthAnchor.constraintEqualToConstant(200)

  LayoutConstraint.activateConstraints([
    narrow,
    child.heightAnchor.constraintEqualToConstant(50),
    child.leadingAnchor.constraintEqualToAnchor(content.leadingAnchor),
    child.bottomAnchor.constraintEqualToAnchor(content.bottomAnchor)
  ])

  t.equal(narrow.active, true, 'activated')

  await afterAnimationFrame()

  t.equal(child.frame.width, 100, 'first width')

  LayoutConstraint.deactivateConstraints([narrow])
  wide.active = true

  t.equal(narrow.active, false, 'deactivated')

  await afterAnimationFrame()

  t.equal(child.frame.width, 200, 'second width')
})

test('yields to a higher priority', async (t) => {
  const window = open(t, 300, 200)
  const content = window.contentView

  const child = constrain(content)

  const weak = child.widthAnchor.constraintEqualToConstant(250)
  weak.priority = LayoutConstraint.LAYOUT_PRIORITY.DEFAULT_LOW

  LayoutConstraint.activateConstraints([
    weak,
    child.widthAnchor.constraintLessThanOrEqualToConstant(120),
    child.heightAnchor.constraintEqualToConstant(50),
    child.leadingAnchor.constraintEqualToAnchor(content.leadingAnchor),
    child.bottomAnchor.constraintEqualToAnchor(content.bottomAnchor)
  ])

  await afterAnimationFrame()

  t.equal(child.frame.width, 120)
})

test('centers and scales relative to another view', async (t) => {
  const window = open(t, 300, 200)
  const content = window.contentView

  const child = constrain(content)

  LayoutConstraint.activateConstraints([
    child.centerXAnchor.constraintEqualToAnchor(content.centerXAnchor),
    child.centerYAnchor.constraintEqualToAnchor(content.centerYAnchor),
    child.widthAnchor.constraintEqualToAnchorMultiplier(content.widthAnchor, 0.5),
    child.heightAnchor.constraintEqualToAnchorMultiplier(content.heightAnchor, 0.25, 10)
  ])

  await afterAnimationFrame()

  t.deepStrictEqual(child.frame, { x: 75, y: 70, width: 150, height: 60 })
})
