const { test } = require('bare-tap')
const {
  AttributedString,
  Button,
  Color,
  ColorSpace,
  Font,
  Gradient,
  Image,
  Menu,
  MenuItem,
  MutableAttributedString,
  Screen,
  TextContainer,
  TextField,
  TextView,
  View
} = require('..')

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
  t.equal(Font.monospacedSystemFontOfSize(12, Font.WEIGHT.REGULAR).fixedPitch, true, 'monospaced')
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
  const string = new MutableAttributedString('Hello')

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
  t.throws(
    () => string.addAttribute(AttributedString.KEY.KERN, 'a', 0, 1),
    TypeError,
    'an attribute'
  )
  t.throws(
    () => string.addAttribute(AttributedString.KEY.FOREGROUND_COLOR, undefined, 0, 1),
    TypeError,
    'a missing attribute'
  )
})

test('an object of the wrong class throws', (t) => {
  const field = new TextField()
  const menu = new Menu()
  const string = new MutableAttributedString('Hello')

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
  t.throws(
    () => string.addAttribute(AttributedString.KEY.FONT, Color.systemRedColor, 0, 1),
    TypeError,
    'an attribute'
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

test('an attributed string keeps its attributes by AppKit name', (t) => {
  const { KEY } = AttributedString
  const color = Color.systemBlueColor

  const string = new MutableAttributedString('hello world', { [KEY.KERN]: 2 })

  string.addAttribute(KEY.FOREGROUND_COLOR, color, 0, 5)
  string.addAttribute(KEY.LINK, 'https://example.com/', 6, 5)

  const { result: hello, effectiveRange } = string.attributesAtIndexEffectiveRange(0)

  t.equal(hello.NSKern, 2, 'from the initializer')
  t.ok(hello.NSColor === color, 'an object')
  t.deepStrictEqual(effectiveRange, { location: 0, length: 5 }, 'the range they cover')

  const { result: world } = string.attributesAtIndexEffectiveRange(6)

  t.ok(world.NSLink instanceof URL, 'a link is a URL')
  t.equal(world.NSLink.href, 'https://example.com/')
  t.equal(world.NSColor, undefined, 'only on its range')

  string.removeAttribute(KEY.KERN, 0, string.length)

  t.equal(string.attributesAtIndexEffectiveRange(0).result.NSKern, undefined, 'removed')

  t.throws(() => string.addAttribute('NSMadeUp', 1, 0, 1), TypeError, 'an unknown key')
})

test('a mutable copy of an attributed string changes on its own', (t) => {
  const string = new AttributedString('hello world')
  const world = string.attributedSubstringFromRange(6, 5).mutableCopy()

  world.appendAttributedString(new AttributedString('!'))

  t.equal(world.string, 'world!')
  t.equal(string.string, 'hello world', 'without changing the original')
})
