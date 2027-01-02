# Conventions

Each API maps to one AppKit API, under the same name, and does not combine calls or invent names. This document describes how AppKit's API is translated to JavaScript.

## Classes

A class keeps its name without the `NS` prefix, so `NSTextField` is `TextField`.

```js
const { Application, TextField } = require('bare-app-kit')
```

A class property is a static property under its AppKit name, and so is an object that a class shares, such as the shared application.

```js
Application.sharedApplication.activate()
Screen.mainScreen
Pasteboard.generalPasteboard
FontPanel.sharedFontPanel
```

An object lives as long as its wrapper, or as long as AppKit holds it, so nothing that manages memory is exposed. There is no `retain`, `release` or `autorelease`, and a window is never released when closed, so it has no `releasedWhenClosed`.

## Initializers

The constructor of a class is its designated initializer, such as `initWithFrame:` for a view, with its arguments flattened as for a method. An initializer that is the designated one with trailing arguments left out is the same constructor with fewer arguments, as for a method, and where AppKit also has `init`, the constructor takes no arguments for it.

```js
// initWithFrame:
const view = new View(0, 0, 100, 100)

// initWithColors: and initWithColors:atLocations:colorSpace:
new Gradient([Color.systemRedColor, Color.systemBlueColor])
new Gradient([Color.systemRedColor, Color.systemBlueColor], [0, 1], ColorSpace.sRGBColorSpace)

// initWithContentRect:styleMask:backing:defer:
const window = new Window(
  0,
  0,
  400,
  300,
  Window.StyleMask.Titled,
  Window.BackingStoreType.Buffered,
  false
)
```

A class with no initializer bound, such as `Control`, or one that AppKit only makes itself, such as `NSApplication`, throws a `TypeError` when constructed.

Any other initializer is a static method under its own name, which returns a new instance.

```js
// initWithContentsOfFile:
const image = Image.initWithContentsOfFile('/path/to/icon.png')
```

A factory method is a static method named after the first part of its selector, as any other method is.

```js
// colorWithSRGBRed:green:blue:alpha:
Color.colorWithSRGBRed(1, 0, 0, 1)

// imageNamed:
Image.imageNamed('NSFolder')
```

## Properties

A property keeps its name and is a JavaScript property. A property whose getter AppKit names with `is`, such as `isEditable`, keeps the name of the property, not of the getter. Where the name of the property collides with a member the wrapper inherits, such as `on` from `EventEmitter`, the property takes the name of its getter instead.

```js
field.editable = false
field.placeholderString = 'Name'
```

A property that AppKit only reads is only read.

```js
window.keyWindow // `true` or `false`
```

A property that holds a struct, such as an `NSRect`, takes and returns a plain object with the same field names. Every field must be given, as AppKit has no partial struct.

```js
const { x, y, width, height } = view.frame

view.frame = { x: 0, y: 0, width: 100, height: 100 }
```

## Methods

A method is named after the first part of its selector, and its arguments keep their order. The labels of the other parts are dropped.

```js
// setFrameOrigin:
window.setFrameOrigin(10, 10)
```

Selectors that share a first part share its name only where each extends the one before it, so the shorter ones are the longer ones with trailing arguments left out. Where they branch, each branch adds the label at which it leaves the others, and the selectors along a branch share that name in the same way. Selectors count across the class, its superclasses and its subclasses, so a binding added later never renames a method. Selectors AppKit has deprecated do not count, and nor do the accessors of a property, as a property is not a method. So `setTag:forSegment:` is `setTag`, next to the `tag` property, as in AppKit.

```js
// fontWithName:size: and fontWithName:matrix:
Font.fontWithNameSize('Menlo', 12)

// convertPoint:toView: and convertPoint:fromView:
view.convertPointToView(10, 10, null)

// constraintEqualToAnchor:, constraintEqualToAnchor:constant: and, on a
// dimension, constraintEqualToAnchor:multiplier: and
// constraintEqualToAnchor:multiplier:constant:
anchor.constraintEqualToAnchor(other)
anchor.constraintEqualToAnchorConstant(other, 10)
dimension.constraintEqualToAnchorMultiplier(other, 0.5)
```

A struct argument is flattened into its fields, unless that is ambiguous. Flattening changes the arguments and never the name, so a selector that names the struct keeps that name.

```js
// moveToPoint:
path.moveToPoint(10, 10)

// setNeedsDisplayInRect:
view.setNeedsDisplayInRect(0, 0, 100, 100)
```

An argument can be left out only where AppKit has a method without it, as above. AppKit has `addSubview:` next to `addSubview:positioned:relativeTo:`, so both work, but `addChildWindow:ordered:` always takes the ordering.

```js
view.addSubview(child)
view.addSubview(child, Window.OrderingMode.Above, null)
```

A method with out parameters returns an object keyed by their names, with what the method returns, if anything, as `result`. Where the return value only says whether the out parameters were filled, the object holds the out parameters alone, and the method returns `null` instead when it fails.

```js
// getPeriodicDelay:interval:
const { delay, interval } = button.getPeriodicDelay()
```

A completion handler that AppKit calls once, when the work is done, is not an argument. The method returns a promise instead, which resolves with the argument of the handler, and rejects with its `NSError` where it has one. A handler that AppKit calls more than once stays a function argument.

```js
// beginSheetModalForWindow:completionHandler:
const response = await alert.beginSheetModalForWindow(window)

// addLocalMonitorForEventsMatchingMask:handler:
const monitor = Event.addLocalMonitorForEventsMatchingMask(Event.Mask.KeyDown, (event) => event)
```

A target and selector pair that AppKit calls repeatedly is not an argument. The object it returns emits an event instead, such as `tick` for a display link.

```js
// displayLinkWithTarget:selector:
view.displayLinkWithTarget().on('tick', () => {})
```

A method that needs a newer macOS than the one the app runs on throws.

An instance method that returns nothing in AppKit returns the object it was called on, so calls can be chained.

```js
window.center().makeKeyAndOrderFront()
```

An argument of the wrong type throws a `TypeError` before AppKit is called. That includes an object of the wrong class, and `null` where AppKit does not take `nil`, which is wherever Swift's type for it is not optional. Only `null` stands for `nil`, so `undefined` throws.

```js
field.stringValue = 5 // throws
```

A call throws when AppKit raises an exception for a reason that correct code can meet, such as reading the red component of a color that is not in an RGB color space. Any other exception that AppKit raises, such as for an index out of range, is a bug, as in AppKit, and ends the process.

```js
// redComponent
Color.systemRedColor.redComponent // throws
```

## Events

A delegate method or notification that returns nothing becomes an event, named after the method without the name of the object that sends it. `windowDidResize:` is `didResize` on a window.

| Delegate method               | Event                |
| ----------------------------- | -------------------- |
| `windowDidResize:`            | `didResize`          |
| `windowWillClose:`            | `willClose`          |
| `textViewDidChangeSelection:` | `didChangeSelection` |

A text field is the delegate of the field editor that edits it, so it gets the events and answers of a text view delegate too, such as `didChangeSelection` and `shouldChangeTextInRange`.

An event passes every argument of the method except the object that sends it, as that is the object the listener is on. A struct is flattened as it is for a method.

An object whose delegate methods become events and answers is its own delegate, so it has no `delegate` property. A data source is different, as described below.

A method that a subclass overrides to be told of something, such as `viewWillDraw`, becomes an event under the name of the method. The override still calls `super`, so AppKit behaves as it would without a listener.

A responder method that handles an event, such as `mouseDown:` or `keyDown:`, becomes an event too, and passes the `Event`. While something listens, the override does not call `super`, as an override that handles the event would not, so the event stops at that view.

```js
view.on('viewWillDraw', () => {})
view.on('mouseDown', (event) => event.locationInWindow)
```

The action of a control is its `change` event, or its `click` event for a button and a menu item, as the name `action` says nothing about when it fires.

```js
button.on('click', () => {})
slider.on('change', () => {})
```

The double action of a table or outline view is its `doubleClick` event.

```js
table.on('doubleClick', () => table.clickedRow)
```

AppKit is only asked to report an event while something listens to it.

A listener that throws is reported as an uncaught exception, which Bare's `uncaughtException` event can catch.

Only an object that this module creates can report events. One that AppKit creates, such as the clip view a scroll view starts with, has nothing to report, so listening to it does nothing.

## Answers

A delegate method whose return value is an answer, such as whether to terminate or what view to show in a cell, becomes a property that holds a function, under the same name as an event would have. The function receives the arguments of the method, as an event would, and returns the answer. While the property is `null`, AppKit's own answer applies.

```js
// applicationShouldTerminate:
Application.sharedApplication.shouldTerminate = () => Application.TerminateReply.TerminateCancel

// tableView:viewForTableColumn:row:
table.viewForTableColumn = (column, row) => view
```

An answer is not an event, as only one function can give it.

An answer that throws, or that returns a value of the wrong type, cannot throw back into AppKit. Its error is reported as an uncaught exception, which Bare's `uncaughtException` event can catch, and AppKit's own answer applies. Where AppKit has none, such as for the item of a collection view, an empty one is used. This holds for data sources and overrides too.

## Overrides

A subclass of `View` can override `flipped`, `acceptsFirstResponder` and `hitTest:`, as in Objective-C. Each stays callable on every view, and an override reaches AppKit's own version through `super`. AppKit asks whether a view is flipped many times a frame, so an override of `flipped` is asked once and its answer kept. AppKit only sees an override of these three, so overriding any other method or property changes only what JavaScript sees. Only `View` allows this, as only the views it makes are this module's own. A subclass of a class that wraps another AppKit class, such as `Button`, throws a `TypeError` when constructed.

```js
class Overlay extends View {
  // flipped
  get flipped() {
    return true
  }

  // hitTest:
  hitTest(x, y) {
    return this.passesThrough ? null : super.hitTest(x, y)
  }
}
```

## Data sources

The methods of a data source protocol, such as `NSTableViewDataSource`, are answers too, but they are given by an object assigned to `dataSource`, as in AppKit. So are the methods of any other object that AppKit calls back, such as the owner passed to `declareTypes:owner:` of a pasteboard. Each method is named after its selector without the object that sends it, whether that leads the selector, as `collectionView:` does, or ends its first part, as `InTableView` does. A method the object lacks gets AppKit's answer, as an optional method that a data source does not implement would.

```js
// numberOfRowsInTableView:
table.dataSource = {
  numberOfRows() {
    return 100
  }
}

// collectionView:numberOfItemsInSection:
collection.dataSource = {
  numberOfItemsInSection(section) {
    return 10
  }
}

// pasteboard:provideDataForType:
pasteboard.declareTypes([Pasteboard.Type.String], {
  provideDataForType(type) {
    pasteboard.setString('Hello', type)
  }
})
```

The names cannot collide with those of the view, such as its own `numberOfRows`, as they live on another object.

## Values

A string is a JavaScript string, and an `NSArray` is an array. An `NSURL` is a JavaScript `URL`, and a method that takes one also takes a string.

```js
panel.URL // URL { href: 'file:///Users/...' }
```

Other values cross like this:

- `nil` is `null`, both ways.
- An `NSDate` is a JavaScript `Date`.
- An `NSData` is an `ArrayBuffer`.
- A selector is its name as a string, such as `'copy:'`.
- A class is its name as a string, such as `'NSString'`.
- An `NSRange` is a `{ location, length }` object, as any struct is.

`NSNotFound` is -1, both ways. An `NSIndexSet` is an array of indexes, and an `NSIndexPath` of a collection view is a `[section, item]` pair.

```js
// selectRowIndexes:byExtendingSelection:
table.selectRowIndexes([1, 2], false)
```

An attributed string and an undo manager are the wrappers of `bare-foundation`, which binds `NSAttributedString` and `NSUndoManager`, both ways. The attribute keys that AppKit declares are `AttributedStringKey`, and an AppKit object crosses as an attribute value like any other.

```js
const { MutableAttributedString } = require('bare-foundation')

const string = new MutableAttributedString('Hello')

string.addAttribute(AttributedStringKey.ForegroundColor, Color.systemRedColor, 0, 5)
```

The `userInfo` of a tracking area is an exception to the rules above. It crosses as the values of `bare-foundation` do, so a `Date` or an `ArrayBuffer` throws going in, and an `NSDate` or an `NSData` comes back as a `bare-foundation` wrapper. An AppKit object in the user info comes back as its wrapper from this module if one is alive, and otherwise as a `bare-foundation` object.

A layer is the wrapper of `bare-core-animation`, and a path or a color of Core Graphics is the wrapper of `bare-core-graphics`, both ways. A display link is made through the view, window or screen it follows, as AppKit makes it.

```js
view.wantsLayer = true
view.layer.cornerRadius = 8

const path = BezierPath.bezierPathWithRect(0, 0, 100, 100).CGPath

view.layer.backgroundColor = Color.systemRedColor.CGColor
```

An `NSError` is a JavaScript `Error` with the message, `code` and `domain` of the error.

```js
// openApplicationAtURL:configuration:completionHandler:
try {
  await Workspace.sharedWorkspace.openApplicationAtURL(url, configuration)
} catch (error) {
  console.error(error.domain, error.code)
}
```

A name keeps AppKit's casing, acronyms included: `URL`, `TIFFRepresentation` and `IBeamCursor`.

## Constants

The values of an enum or a set of flags are grouped under the class that Swift nests it in, as `AppKit.apinotes` and `Foundation.apinotes` give it. The group is named after the enum without its prefix and the class name, cased as AppKit cases it. A value is named as Swift imports it, with its first letter in upper case. For most enums, that is the Objective-C name of the value without the name of the enum. So `NSWindowOrderingMode`, which Swift nests in `NSWindow`, is `Window.OrderingMode`, and `NSFloatingWindowLevel`, which Swift names `floating`, is `Window.Level.Floating`. An enum whose name does not start with the class name keeps all of it, so `NSTokenStyle`, which Swift nests in `NSTokenField`, is `TokenField.TokenStyle`.

```js
// NSWindowStyleMaskTitled
Window.StyleMask.Titled | Window.StyleMask.Closable
```

An enum that Swift does not nest in a class, such as `NSTextAlignment`, is exported by the module under its name. So is one that Swift nests in a class this module does not wrap, such as `NSAttributedString.Key`, which is `AttributedStringKey`. A constant that belongs to no enum, such as `NSVariableStatusItemLength`, is exported the same way.

```js
const { TextAlignment, VariableStatusItemLength } = require('bare-app-kit')
```
