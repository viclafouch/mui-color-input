> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-color-input/llms.txt

# MUI color input

> A color input designed for the React library MUI

This file contains all documentation content in a single document following the llmstxt.org standard.

## Getting Started

### Install

```bash
npm install mui-color-input
```

It needs [MUI](https://mui.com/material-ui/getting-started/installation/) 9, with the styling engine that MUI installs, and React 19. It supports [the browsers of MUI](https://mui.com/material-ui/getting-started/supported-platforms/).

### Simple usage

```jsx
import React from 'react'
import { MuiColorInput } from 'mui-color-input'

const MyComponent = () => {
  const [color, setColor] = React.useState('#ffffff')

  const handleChange = (newColor) => {
    setColor(newColor)
  }

  return (
    <MuiColorInput format="hex" value={color} onChange={handleChange} />
  )
}
```

### Next.js and TanStack Start

The components render on the server and carry `'use client'`: import them from a Server Component or a Client Component, with nothing to transpile.

In the App Router, MUI needs [its cache provider](https://mui.com/material-ui/integrations/nextjs/) in the root layout. Without it, React reports a hydration error, for any MUI component.

With `defaultValue` and `name`, a component keeps its own value and sends it with its form. A Server Component can use it without any state:

```jsx
<form action={save}>
  <MuiColorInput name="color" />
</form>
```

---

## API Reference

The props are defined within `MuiColorInputProps`.

### `value`

- Type: `MuiColorInputValue`
- Default: `undefined`: the component keeps its own value

Start a controlled value at `''`, not at `undefined`.

The string parsing is very permissive. It is meant to make typing a color as input as easy as possible. All commas, percentages, parenthesis are optional, and most input allow either 0-1, 0%-100%, or 0-n (where n is either 100, 255, or 360 depending on the value).

HSL and HSV both require either 0%-100% or 0-1 for the `S`/`L`/`V` properties. The `H` (hue) can have values between 0%-100% or 0-360.

RGB input requires either 0-255 or 0%-100%.

Source : https://github.com/scttcper/tinycolor#accepted-string-input

Here are some examples of string input:

#### Hex, 8-digit (RGBA) Hex

```tsx
<MuiColorInput value="#000" />
<MuiColorInput value="000" />
<MuiColorInput value="#369C" />
<MuiColorInput value="#f0f0f6" />
<MuiColorInput value="#f0f0f688" />
<MuiColorInput value="f0f0f688" />
```

#### RGB, RGBA

```tsx
<MuiColorInput value="rgb (255, 0, 0)" />
<MuiColorInput value="rgb 255 0 0" />
<MuiColorInput value="rgba (255, 0, 0, .5)" />
<MuiColorInput value={{ r: 255, g: 0, b: 0 }} />
```

#### HSL, HSLA

```tsx
<MuiColorInput value="hsl(0, 100%, 50%)" />
<MuiColorInput value="hsla(0, 100%, 50%, .5)" />
<MuiColorInput value="hsl 0 1.0 0.5" />
<MuiColorInput value={{ h: 0, s: 1, l: 0.5 }} />
```

#### HSV, HSVA

```tsx
<MuiColorInput value="hsv(0, 100%, 50%)" />
<MuiColorInput value="hsva(0, 100%, 50%, .5)" />
<MuiColorInput value="hsv (0 100% 100%)" />
<MuiColorInput value={{ h: 0, s: 100, v: 100 }} />
```

### `onChange`

- Default: `undefined`
- Type: `(color: string, colors: MuiColorInputColors) => void`

Gets called once the user updates the color value.

The callback gives you **2 parameters**:
  1. The new color [value](#value) stringified
  2. An object of the color value in different formats stringified (`hex`, `hex8`, `hsl`, `hsv`, `rgb`)

Example:

```tsx
const handleChange = (color, colors) => {
  /**
  color: "#ffffff"
  colors: {
    hex: "#ffffff",
    hex8: "#ffffffff",
    hsl: "hsl(0, 0%, 100%)",
    hsv: "hsv(0, 0%, 100%)",
    rgb: "rgb(255, 255, 255)"
  }
  **/
}

<MuiColorInput format="hex" onChange={handleChange} />
```

### `defaultValue`

- Type: `MuiColorInputValue`
- Default: `''`

The first value of a component that keeps its own value, without [`value`](#value).

```tsx
<MuiColorInput name="color" defaultValue="#1976d2" />
```

The form receives the color in the [`format`](#format) of the component.

### `format`

- Default: `"rgb"`
- Type: `MuiColorInputFormat`

The format to use for the color [value](#value). The first parameter of `onChange` respects this format.

**Available formats**: `hex`, `hex8`, `hsl`, `hsv` and `rgb`.

```tsx
<MuiColorInput format="hex" />
<MuiColorInput format="hex8" />
<MuiColorInput format="rgb" />
<MuiColorInput format="hsv" />
<MuiColorInput format="hsl" />
```

### `fallbackValue`

- Default: `undefined`
- Type: `MuiColorInputValue`

A fallback color [value](#value) that replaces an invalid color when the input loses the focus. Without it, the invalid text stays.

```tsx
<MuiColorInput fallbackValue="#ffffff" />
<MuiColorInput fallbackValue="#ffffffff" />
<MuiColorInput fallbackValue="hsv(0, 0%, 100%)" />
<MuiColorInput fallbackValue="rgb(255, 255, 255)" />
<MuiColorInput fallbackValue={{ h: 0, s: 100, v: 100 }} />
```

### `hideAlpha`

- Default: `false`
- Type: `boolean`

Whether to hide the slider of the color's alpha channel.

```tsx
<MuiColorInput hideAlpha />
```

### `adornmentPosition`

- Default: `"start"`
- Type: `"start" | "end"`

The position of the color button adornment relative to the text input.

```tsx
<MuiColorInput adornmentPosition="end" />
```

### `disablePopover`

- Default: `false`
- Type: `boolean`

Whether to disable the color picker popover. When set to `true`, clicking the color button will not open the popover.

```tsx
<MuiColorInput disablePopover />
```

### `slots`, `slotProps`, `classes`

See [Customization](https://viclafouch.github.io/mui-color-input/docs/css.md).

---

## Color validation

`matchIsValidColor` says whether a color is valid.

```jsx
import React from 'react'
import { MuiColorInput, matchIsValidColor } from 'mui-color-input'

const MyComponent = () => {
  const [value, setValue] = React.useState('#ffffff')

  return (
    <MuiColorInput
      format="hex"
      value={value}
      onChange={(newValue) => setValue(newValue)}
      error={!matchIsValidColor(value)}
    />
  )
}
```

---

## Customization

`MuiColorInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

### Slots

| Slot | Element | `slotProps` | `slots` | Class | Theme |
| --- | --- | --- | --- | --- | --- |
| `root` | The root element, a [TextField](https://mui.com/material-ui/api/text-field/) | | | `.MuiColorInput-root` | yes |
| `colorButton` | The [Button](https://mui.com/material-ui/api/button/) that opens the picker | yes | yes | `.MuiColorInput-colorButton` | yes |
| `popover` | The [Popover](https://mui.com/material-ui/api/popover/) of the picker | yes |  | `.MuiColorInput-popover` | yes |
| `hueSlider` | The [Slider](https://mui.com/material-ui/api/slider/) of the hue | yes |  | `.MuiColorInput-hueSlider` | yes |
| `alphaSlider` | The [Slider](https://mui.com/material-ui/api/slider/) of the alpha channel | yes |  | `.MuiColorInput-alphaSlider` | yes |
| `saturationInput` | The hidden range input of the saturation | yes |  |  |  |
| `brightnessInput` | The hidden range input of the brightness | yes |  |  |  |
| `colorSpace` | The area of the saturation and the brightness |  |  | `.MuiColorInput-colorSpace` |  |
| `thumb` | The thumb of that area |  |  | `.MuiColorInput-thumb` |  |

The slots of the [TextField](https://mui.com/material-ui/api/text-field/#slots) itself work too: `input`, `htmlInput`, `inputLabel` and `formHelperText`.

One more class marks a state:

- `.MuiColorInput-thumbActive`: The thumb, while the user drags it.

### `slotProps`

The props of a slot, as an object or as a function. The function receives the `ownerState`: the props of the component and its state. Here, it also holds `isOpen`.

```jsx
<MuiColorInput
  slotProps={{
    colorButton: { 'aria-label': 'Ouvrir le sélecteur de couleur' },
    popover: { slotProps: { paper: { 'aria-label': 'Sélecteur de couleur' } } },
    saturationInput: { 'aria-label': 'Saturation' },
    brightnessInput: { 'aria-label': 'Luminosité' },
    hueSlider: { 'aria-label': 'Teinte' },
    alphaSlider: { 'aria-label': 'Opacité' }
  }}
/>
```

### `slots`

A component that replaces the one of a slot. It receives the props of the slot and its `ownerState`.

A `colorButton` slot receives the props of a button, and `bgColor` and `isBgColorValid`:

```jsx
const TextButton = ({ bgColor, isBgColorValid, ownerState, ...buttonProps }) => (
  <Button {...buttonProps} sx={{ color: bgColor }}>
    Pick
  </Button>
)

<MuiColorInput slots={{ colorButton: TextButton }} />
```

### Classes

Target a class name, or take it from the exported `colorInputClasses`:

```jsx
import { styled } from '@mui/material/styles'
import { MuiColorInput, colorInputClasses } from 'mui-color-input'

const StyledMuiColorInput = styled(MuiColorInput)({
  [`& .${colorInputClasses.colorButton}`]: {
    opacity: 0.8
  }
})
```

To add your own classes to the slots, with Tailwind CSS for example, use the `classes` prop:

```jsx
<MuiColorInput classes={{ root: 'my-root', colorButton: 'my-class' }} />
```

### Theme

The theme customizes every `MuiColorInput` of your app, as it does [any MUI component](https://mui.com/material-ui/customization/theme-components/).

```jsx
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  components: {
    MuiColorInput: {
      defaultProps: { format: 'hex' },
      styleOverrides: {
        root: {
          maxWidth: 400,
          variants: [{ props: { disablePopover: true }, style: { maxWidth: 200 } }]
        },
        colorButton: { borderRadius: '50%' }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, Theme } from '@mui/material/styles'
import type { MuiColorInputProps } from 'mui-color-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiColorInput: 'root' | 'colorButton' | 'popover' | 'hueSlider' | 'alphaSlider'
  }

  interface ComponentsPropsList {
    MuiColorInput: Partial<MuiColorInputProps>
  }

  interface Components {
    MuiColorInput?: {
      defaultProps?: ComponentsPropsList['MuiColorInput']
      styleOverrides?: ComponentsOverrides<Omit<Theme, 'components'>>['MuiColorInput']
    }
  }
}
```

---

## TextField inheritance

`MuiColorInput` also accepts the props of the MUI [TextField](https://mui.com/material-ui/api/text-field/), except `multiline`, `select`, `type`, `inputProps` and `InputProps`. For the last two, use [`slotProps`](https://viclafouch.github.io/mui-color-input/docs/css.md#slotprops).

#### Example

```jsx
<MuiColorInput size="small" variant="outlined" disabled />
```

---

## Playground

Need to play around with **MuiColorInput** in a live environment before deciding if it's the right fit? No problem.

[![Open in CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/stoic-perlman-28h6l9)

---

## React Hook Form

`MuiColorInput` in a form of [React Hook Form](https://react-hook-form.com/):

```tsx
import React from "react";
import Button from "@mui/material/Button";
import { MuiColorInput, matchIsValidColor } from "mui-color-input";
import { Controller, useForm } from "react-hook-form";

const App = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      color: "#ffffff"
    }
  });

  const onSubmit = (data) => {
    alert(JSON.stringify(data));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="color"
        control={control}
        rules={{ validate: matchIsValidColor }}
        render={({ field: { ref, ...field }, fieldState }) => (
          <MuiColorInput
            {...field}
            inputRef={ref}
            format="hex"
            helperText={fieldState.invalid ? "Color is invalid" : ""}
            error={fieldState.invalid}
          />
        )}
      />
     <div>
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Submit
        </Button>
      </div>
    </form>
  )
}
```

[![Edit on CodeSandbox](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/s/react-hook-form-with-mui-color-input-94iiv1?fontsize=14&hidenavigation=1&theme=dark)

---

## TypeScript

The package ships its types. The props are defined within the `MuiColorInputProps` type.

```tsx
import React from 'react'
import {
  MuiColorInput,
  type MuiColorInputValue,
  type MuiColorInputColors,
  type MuiColorInputFormat,
  type MuiColorInputProps
} from 'mui-color-input'

const MyComponent = () => {
  const [value, setValue] = React.useState<MuiColorInputValue>('#ffffff')

  const handleChange = (newValue: string, colors: MuiColorInputColors) => {
    setValue(newValue)
  }

  const format: MuiColorInputFormat = 'hex'

  return <MuiColorInput value={value} onChange={handleChange} format={format} />
}
```
