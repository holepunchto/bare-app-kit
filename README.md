# bare-app-kit

AppKit for Bare on macOS. It gives you AppKit's windows, views and controls in JavaScript, along with a runtime that starts the application for you, so a Bare app can have a native Mac window.

```
npm i bare-app-kit
```

## Usage

```js
const { Window, Button, TextField } = require('bare-app-kit')

const window = new Window(
  0,
  0,
  400,
  200,
  Window.StyleMask.Titled | Window.StyleMask.Closable,
  Window.BackingStoreType.Buffered,
  false
)

window.title = 'Hello'

const field = new TextField(20, 140, 360, 24)

field.placeholderString = 'Your name'

const button = new Button(20, 100, 120, 32)

button.title = 'Greet'

button.on('click', () => {
  window.title = `Hello, ${field.stringValue || 'stranger'}`
})

window.contentView.addSubview(field)
window.contentView.addSubview(button)
window.makeKeyAndOrderFront()
```

Build the app with `bare-build` and this runtime:

```console
bare-build --host darwin-arm64 --runtime bare-app-kit/runtime --identifier com.example.Hello index.js
```

Views are laid out from the top left, in points. Objects that have events, such as windows, controls and menu items, emit them as ordinary events. AppKit is only asked to report an event while something listens to it.

## License

Apache-2.0
