<div align="center">
  <img src="https://viclafouch.github.io/mui-color-input/img/logo.jpg" width="70" />
</div>
<div align="center">
<h1>Material UI color input</h1>
  <p>A color input designed for the React library <a href="https://mui.com/">MUI</a></p>
</div>
<div align="center">

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/viclafouch/mui-color-input/blob/main/LICENSE)
![ts](https://badgen.net/badge/Built%20With/TypeScript/blue)
[![npm](https://img.shields.io/npm/v/mui-color-input)](https://www.npmjs.com/package/mui-color-input)

</div>

<div align="center">
  <img src="https://github.com/viclafouch/mui-color-input/blob/main/mui-color-input.gif" width="100%" />
</div>

## Installation

```bash
npm install mui-color-input
```

The component uses [@ctrl/tinycolor](https://www.npmjs.com/package/@ctrl/tinycolor) for color parsing and formatting.

## Usage

```jsx
import React from 'react'
import { MuiColorInput } from 'mui-color-input'

const MyComponent = () => {
  const [value, setValue] = React.useState('#ffffff')

  const handleChange = (newValue) => {
    setValue(newValue)
  }

  return <MuiColorInput format="hex" value={value} onChange={handleChange} />
}
```

## Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

## [Documentation](https://viclafouch.github.io/mui-color-input/)

## Migrate from v9 to v10

### Renamed

The component now follows the conventions of MUI: see [Customization](https://viclafouch.github.io/mui-color-input/docs/css/).

| Before | Now |
| --- | --- |
| `Adornment` | `slots.colorButton` |
| `PopoverProps` | `slotProps.popover` |
| `isAlphaHidden` | `hideAlpha` |
| export `MuiColorInputButton` | `slotProps.colorButton` |
| type `MuiColorButtonProps` | `MuiColorInputButtonProps` |
| `value={undefined}` to empty the field | `value=""`: without a `value`, the component keeps its own |
| `.MuiColorInput-TextField` | `.MuiColorInput-root` |
| `.MuiColorInput-Button` | `.MuiColorInput-colorButton` |
| `.MuiColorInput-Popover` | `.MuiColorInput-popover` |
| `.MuiColorInput-ColorSpace` | `.MuiColorInput-colorSpace` |
| `.MuiColorInput-HueSlider`, `.MuiColorInput-AlphaSlider` | `.MuiColorInput-hueSlider`, `.MuiColorInput-alphaSlider` |

### Changed

- MUI 9 and React 19 are required. With MUI 7 or React 18, stay on v9.
- `value` is optional: new props `defaultValue` and `name`.
- Without a `value`, the component keeps its own. Start a controlled value at `''`, never at `undefined`.
- `MuiColorInputProps` is a type, no longer an interface. A `slots.colorButton` finds `disablePopover` in its `ownerState`.
- The form receives the color in the `format` of the component, no longer the typed text.
- The code is compiled by the [React Compiler](https://react.dev/reference/react-compiler/compiling-libraries).
- The supported browsers are [those of MUI 9](https://mui.com/material-ui/getting-started/supported-platforms/): Chrome 117, Edge 121, Firefox 121 and Safari 17.
- `transpilePackages` is no longer needed in Next.js.
- The color button is named "Open the color picker", the popover is a dialog named "Color picker" and its area holds two sliders, "Saturation" and "Brightness". A test that finds them by their role may change.
- With `disablePopover`, the color button is hidden from screen readers and from the Tab key.
- Your `inputRef` no longer breaks the focus, which goes back to the input when the popover closes.
- `oklch()` is now a valid color, and `rgb(255 0 0 / 50%)` keeps its alpha.
- The published file is now `dist/index.js`. An import of `mui-color-input` stays the same. An import of `mui-color-input/dist/mui-color-input.es.js` must become `mui-color-input`.
- `package.json` has no `main` field anymore, only `exports`. A tool that does not read `exports`, such as webpack 4, no longer finds the package.
- `@ctrl/tinycolor` is no longer copied into the published file. Your package manager installs it, and your app shares one copy of it.
- A `TinyColor` object that holds an invalid color now counts as invalid, in `value` and in `matchIsValidColor`.
- The package declares `sideEffects: false`, so a bundler drops what your app does not use.

## Changelog

Go to [GitHub Releases](https://github.com/viclafouch/mui-color-input/releases)

## TypeScript

This library comes with TypeScript "typings". If you happen to find any bugs in those, create an issue.

### 🐛 Bugs

Please file an issue for bugs, missing documentation, or unexpected behavior.

### 💡 Feature Requests

Please file an issue to suggest new features. Vote on feature requests by adding
a 👍. This helps maintainers prioritize what to work on.

## LICENSE

MIT
