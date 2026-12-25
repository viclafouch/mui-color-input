> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-color-input/llms.txt

# Customization

> Style MuiColorInput and replace its parts with slots, slotProps, classes and the MUI theme.

`MuiColorInput` follows the conventions of [the MUI components](https://mui.com/material-ui/customization/overriding-component-structure/): the same `slots`, `slotProps`, `classes`, `sx` and theme keys.

## Slots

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

## `slotProps`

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

## `slots`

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

## Classes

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

## Theme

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
