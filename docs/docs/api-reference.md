---
sidebar_position: 3
---

# API Reference

This article discusses the API and props of **MuiColorInput**. Props are defined within `MuiColorInputProps`.

## `value`

- Type: `MuiColorInputValue`
- Required: `true`

The string parsing is very permissive. It is meant to make typing a color as input as easy as possible. All commas, percentages, parenthesis are optional, and most input allow either 0-1, 0%-100%, or 0-n (where n is either 100, 255, or 360 depending on the value).

HSL and HSV both require either 0%-100% or 0-1 for the `S`/`L`/`V` properties. The `H` (hue) can have values between 0%-100% or 0-360.

RGB input requires either 0-255 or 0%-100%.

Source : https://github.com/scttcper/tinycolor#accepted-string-input

Here are some examples of string input:

### Hex, 8-digit (RGBA) Hex

```tsx
<MuiColorInput value="#000" />
<MuiColorInput value="000" />
<MuiColorInput value="#369C" />
<MuiColorInput value="#f0f0f6" />
<MuiColorInput value="#f0f0f688" />
<MuiColorInput value="f0f0f688" />
```

### RGB, RGBA

```tsx
<MuiColorInput value="rgb (255, 0, 0)" />
<MuiColorInput value="rgb 255 0 0" />
<MuiColorInput value="rgba (255, 0, 0, .5)" />
<MuiColorInput value={{ r: 255, g: 0, b: 0 }} />
```

### HSL, HSLA

```tsx
<MuiColorInput value="hsl(0, 100%, 50%)" />
<MuiColorInput value="hsla(0, 100%, 50%, .5)" />
<MuiColorInput value="hsl 0 1.0 0.5" />
<MuiColorInput value={{ h: 0, s: 1, l: 0.5 }} />
```

### HSV, HSVA

```tsx
<MuiColorInput value="hsv(0, 100%, 50%)" />
<MuiColorInput value="hsva(0, 100%, 50%, .5)" />
<MuiColorInput value="hsv (0 100% 100%)" />
<MuiColorInput value={{ h: 0, s: 100, v: 100 }} />
```

## `onChange`

- Default: `undefined`
- Type: `(color: string, colors: MuiColorInputColors) => void`
- Required: `false`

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

<MuiColorInput onChange={handleChange} />
```

## `format`

- Default: `"rgb"`
- Type: `MuiColorInputFormat`
- Required: `false`

The format to use for the color [value](#value). The first parameter of `onChange` respects this format.

**Available formats**: `hex`, `hex8`, `hsl`, `hsv` and `rgb`.

```tsx
<MuiColorInput format="hex" />
<MuiColorInput format="hex8" />
<MuiColorInput format="rgb" />
<MuiColorInput format="hsv" />
<MuiColorInput format="hsl" />
```

## `fallbackValue`

- Default: `undefined`
- Type: `MuiColorInputValue`
- Required: `false`

A fallback color [value](#value) that replaces an invalid color when the input loses the focus. Without it, the invalid text stays.

```tsx
<MuiColorInput fallbackValue="#ffffff" />
<MuiColorInput fallbackValue="#ffffffff" />
<MuiColorInput fallbackValue="hsv(0, 0%, 100%)" />
<MuiColorInput fallbackValue="rgb(255, 255, 255)" />
<MuiColorInput fallbackValue={{ h: 0, s: 100, v: 100 }} />
```

## `isAlphaHidden`

- Default: `false`
- Type: `boolean`
- Required: `false`

Whether to hide the slider of the color's alpha channel.

```tsx
<MuiColorInput isAlphaHidden />
```

## `adornmentPosition`

- Default: `"start"`
- Type: `"start" | "end"`
- Required: `false`

The position of the color button adornment relative to the text input.

```tsx
<MuiColorInput adornmentPosition="end" />
```

## `disablePopover`

- Default: `false`
- Type: `boolean`
- Required: `false`

Whether to disable the color picker popover. When set to `true`, clicking the color button will not open the popover.

```tsx
<MuiColorInput disablePopover />
```

## `Adornment`

- Default: `MuiColorInputButton`
- Type: `(props: MuiColorButtonProps) => React.ReactNode`
- Required: `false`

A custom component to replace the default color button adornment. To translate the name of the default one, wrap it:

```tsx
const FrenchButton = (props) => {
  return <MuiColorInputButton {...props} aria-label="Ouvrir le sélecteur de couleur" />
}
```

Or replace it:

```tsx
const MyCustomButton = ({ bgColor, isBgColorValid, disablePopover, ...buttonProps }) => {
  return <button type="button" {...buttonProps} style={{ backgroundColor: bgColor }} />
}

<MuiColorInput Adornment={MyCustomButton} />
```

## `PopoverProps`

- Default: `undefined`
- Type: `PopoverProps`
- Required: `false`

Props passed to the MUI [Popover](https://mui.com/material-ui/api/popover/) component (except `anchorEl`, `open`, and `children` which are managed internally).

```tsx
<MuiColorInput PopoverProps={{ anchorOrigin: { vertical: 'bottom', horizontal: 'left' } }} />
```

