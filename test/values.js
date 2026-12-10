const { test } = require('bare-tap')
const CoreAnimationLayer = require('bare-core-animation/layer')
const CoreGraphicsColor = require('bare-core-graphics/color')
const CoreGraphicsPath = require('bare-core-graphics/path')
const {
  BezierPath,
  Button,
  Color,
  ColorSpace,
  Font,
  Gradient,
  Image,
  Menu,
  MenuItem,
  Screen,
  TextContainer,
  TextField,
  TextView,
  TrackingArea,
  View
} = require('..')
const { collect } = require('./helpers')

test('creates a color', (t) => {
  const color = Color.colorWithSRGBRed(1, 0.5, 0, 0.25)

  t.equal(color.alphaComponent, 0.25, 'alpha')
  t.equal(color.colorWithAlphaComponent(0.75).alphaComponent, 0.75, 'with alpha')
})

test('a color has components once it is in a color space', (t) => {
  const color = Color.systemRedColor

  t.throws(() => color.redComponent, 'not yet')

  const srgb = color.colorUsingColorSpace(ColorSpace.sRGBColorSpace)

  t.ok(srgb.redComponent > srgb.blueComponent, 'red')
  t.equal(srgb.numberOfComponents, 4, 'with alpha')
})

test('places the colors of a gradient', (t) => {
  const red = Color.colorWithSRGBRed(1, 0, 0, 1)
  const blue = Color.colorWithSRGBRed(0, 0, 1, 1)
  const srgb = ColorSpace.sRGBColorSpace

  const even = new Gradient([red, blue])
  const placed = new Gradient([red, blue], [0, 0.5], srgb)

  t.ok(even.interpolatedColorAtLocation(0.75).colorUsingColorSpace(srgb).redComponent > 0, 'even')
  t.equal(
    placed.interpolatedColorAtLocation(0.75).colorUsingColorSpace(srgb).redComponent,
    0,
    'placed'
  )
})

test('a text view takes the text container it is made with', (t) => {
  const container = new TextContainer(100, 50)
  const view = new TextView(0, 0, 100, 50, container)

  t.ok(view.textContainer === container)
})

test('returns the same system color', (t) => {
  t.ok(Color.systemRedColor === Color.systemRedColor)
})

test('returns the wrapper of an assigned color', (t) => {
  const field = new TextField()
  const color = Color.systemRedColor

  field.textColor = color

  t.ok(field.textColor === color)
})

test('creates a font', (t) => {
  const font = Font.systemFontOfSize(13)

  t.equal(font.pointSize, 13, 'size')
  t.ok(font.ascender > 0, 'ascender')
  t.ok(font.descender < 0, 'descender')

  t.equal(Font.boldSystemFontOfSize(20).pointSize, 20, 'bold')
  t.equal(Font.monospacedSystemFontOfSize(12, Font.Weight.Regular).fixedPitch, true, 'monospaced')
})

test('finds a font by name', (t) => {
  const font = Font.fontWithNameSize('Helvetica', 12)

  t.equal(font.familyName, 'Helvetica', 'found')
  t.equal(Font.fontWithNameSize('No Such Font', 12), null, 'missing')
})

test('creates an image', (t) => {
  const image = new Image(30, 20)

  t.deepStrictEqual(image.size, { width: 30, height: 20 }, 'size')

  image.size = { width: 60, height: 40 }

  t.deepStrictEqual(image.size, { width: 60, height: 40 }, 'resized')

  image.template = true

  t.equal(image.template, true, 'template')
})

test('finds an image by the name it was given', (t) => {
  const image = new Image(10, 10)

  t.equal(image.setName('bare-app-kit-test'), true, 'named')
  t.equal(image.name(), 'bare-app-kit-test', 'name')
  t.ok(Image.imageNamed('bare-app-kit-test') === image, 'found')

  image.setName(null)

  t.equal(Image.imageNamed('bare-app-kit-test'), null, 'unnamed')
})

test('finds a symbol image', (t) => {
  t.ok(Image.imageWithSystemSymbolNameAccessibilityDescription('star', null) !== null, 'found')
  t.equal(
    Image.imageWithSystemSymbolNameAccessibilityDescription('no.such.symbol', null),
    null,
    'missing'
  )
  t.equal(Image.initWithContentsOfFile('/no/such/file.png'), null, 'missing file')
})

test('describes the main screen', (t) => {
  const screen = Screen.mainScreen

  t.ok(Screen.screens.includes(screen), 'among the screens')
  t.ok(screen.frame.width > 0 && screen.frame.height > 0, 'has a size')
  t.ok(screen.backingScaleFactor >= 1, 'scale factor')
  t.ok(screen.visibleFrame.height <= screen.frame.height, 'visible frame within the frame')
})

test('a value of the wrong type throws', (t) => {
  const field = new TextField()
  t.throws(
    () => {
      field.stringValue = 5
    },
    TypeError,
    'a string'
  )
  t.throws(
    () => {
      field.stringValue = null
    },
    TypeError,
    'a missing string'
  )
  t.throws(() => new View('a', 0, 0, 0), TypeError, 'a number')
})

test('an object of the wrong class throws', (t) => {
  const field = new TextField()
  const menu = new Menu()

  t.throws(
    () => {
      field.font = Color.systemRedColor
    },
    TypeError,
    'a property'
  )
  t.throws(() => menu.addItem(new Menu()), TypeError, 'an argument')
  t.throws(() => menu.addItem(null), TypeError, 'a missing argument')
  t.throws(
    () => {
      menu.itemArray = [new MenuItem(), new Button()]
    },
    TypeError,
    'an array element'
  )

  field.font = null

  t.pass('a property that AppKit allows to be nil takes null')
})

test('a struct needs every field', (t) => {
  const view = new View()

  t.throws(() => {
    view.frame = { x: 0, y: 0, width: 10 }
  })
})

test('a tracking area keeps its user info', (t) => {
  const owner = new View()
  const color = Color.colorWithSRGBRed(1, 0, 0, 1)

  const options = TrackingArea.Options.MouseEnteredAndExited | TrackingArea.Options.ActiveAlways

  const area = new TrackingArea(0, 0, 10, 10, options, owner, { id: 7, tags: ['a', 'b'], color })

  t.strictEqual(area.userInfo.id, 7)
  t.deepStrictEqual(area.userInfo.tags, ['a', 'b'])
  t.equal(area.userInfo.color, color, 'a wrapper, as itself')

  const none = new TrackingArea(0, 0, 10, 10, options, owner, null)

  t.equal(none.userInfo, null)

  t.throws(() => new TrackingArea(0, 0, 10, 10, options, owner, 5), TypeError)
})

test('a bezier path converts to and from a Core Graphics path', (t) => {
  const path = BezierPath.bezierPathWithRect(1, 2, 3, 4)

  t.deepStrictEqual(path.CGPath.getBoundingBox(), { x: 1, y: 2, width: 3, height: 4 })

  const other = new BezierPath()
  other.CGPath = CoreGraphicsPath.createWithRect(5, 6, 7, 8, null)

  t.deepStrictEqual(other.bounds, { x: 5, y: 6, width: 7, height: 8 })

  t.throws(() => {
    other.CGPath = path
  }, TypeError)
})

test('a view takes a Core Animation layer', (t) => {
  const view = new View()

  view.wantsLayer = true

  t.ok(view.layer instanceof CoreAnimationLayer)

  const layer = new CoreAnimationLayer()
  view.layer = layer

  t.equal(view.layer, layer)

  view.layer = null

  t.throws(() => {
    view.layer = 5
  }, TypeError)
})

test('an AppKit object in a user info keeps the wrapper of its class', async (t) => {
  const owner = new View()
  const options = TrackingArea.Options.MouseEnteredAndExited | TrackingArea.Options.ActiveAlways

  const area = new TrackingArea(0, 0, 10, 10, options, owner, { color: Color.systemBrownColor })

  await collect(new WeakRef(Color.systemBrownColor))

  t.notOk(area.userInfo.color instanceof Color, 'without a wrapper, a Foundation object')

  const color = Color.systemBrownColor

  t.ok(color instanceof Color, 'the color is still a color')
  t.ok(area.userInfo.color === color, 'and the user info has its wrapper')
})

test('a color converts to and from a Core Graphics color', (t) => {
  const srgb = Color.systemRedColor.colorUsingColorSpace(ColorSpace.sRGBColorSpace)
  const components = Color.systemRedColor.CGColor.getComponents()

  t.equal(components.length, 4)
  t.ok(
    [srgb.redComponent, srgb.greenComponent, srgb.blueComponent, srgb.alphaComponent].every(
      (component, i) => Math.abs(component - components[i]) < 1e-6
    ),
    'in sRGB'
  )

  const color = Color.colorWithCGColor(CoreGraphicsColor.createSRGB(0, 0.5, 1, 1))

  t.deepStrictEqual(
    [color.redComponent, color.greenComponent, color.blueComponent],
    [0, 0.5, 1],
    'from a Core Graphics color'
  )

  t.throws(
    () => Color.colorWithCGColor(CoreGraphicsPath.createWithRect(0, 0, 1, 1, null)),
    TypeError
  )
})

test('a layer takes the Core Graphics color of a color', (t) => {
  const view = new View()

  view.wantsLayer = true
  view.layer.backgroundColor = Color.colorWithSRGBRed(1, 0.5, 0, 1).CGColor

  t.deepStrictEqual(view.layer.backgroundColor.getComponents(), [1, 0.5, 0, 1])
})

test('only null stands for nil', (t) => {
  t.throws(
    () => {
      new TextField().placeholderString = undefined
    },
    TypeError,
    'for a string'
  )

  t.throws(() => new View().addSubview(undefined), TypeError, 'for an object')
})

test('keeps a string with an unpaired surrogate', (t) => {
  const field = new TextField()

  field.stringValue = 'a\ud800b'

  t.equal(field.stringValue, 'a\ud800b')
})
