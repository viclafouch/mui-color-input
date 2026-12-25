---
sidebar_position: 5
---

# CSS

Like any component, if you want to override a component's styles using custom classes, you can use the `className` prop.

```jsx
<MuiColorInput className="my-class-name" />
```

Then, you can use the different global class names (see below) to target an element of `MuiColorInput`.

| 	Global class                            | Description                                                                                                                   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `.MuiColorInput-TextField`                        | 	Styles applied to the root element.                                                                                                                   |
| `.MuiColorInput-Button`                        | 	Styles applied to the [Button](https://mui.com/material-ui/api/button/) component                                                                                                                  |
| `.MuiColorInput-Popover`                        | 	Styles applied to the [Popover](https://mui.com/material-ui/api/popover/) component
| `.MuiColorInput-ColorSpace`                        | 	Styles applied to the ColorSpace component                                                                                                                  |
| `.MuiColorInput-HueSlider`                      | 	Styles applied to the Hue [Slider](https://mui.com/material-ui/api/slider/)
| `.MuiColorInput-AlphaSlider`                            | 	Styles applied to the Alpha [Slider](https://mui.com/material-ui/api/slider/)           |


The popover and what it holds are rendered at the end of the page, outside of the root element: style them with a global stylesheet, or with the [theme](#theme).

## Example with styled-component / emotion

```jsx
import { styled } from 'styled-components' // or emotion
import { MuiColorInput } from 'mui-color-input'

const MuiColorInputStyled = styled(MuiColorInput)`
  & .MuiColorInput-Button {
    border-radius: 50%;
  }
`

function MyComponent() {
  return <MuiColorInputStyled />
}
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
        root: { maxWidth: 300 },
        button: { borderRadius: '50%' },
        popover: { marginBlockStart: 8 }
      }
    }
  }
})
```

In TypeScript, declare the component once in your app, as [MUI does for a custom component](https://mui.com/material-ui/customization/creating-themed-components/#typescript):

```ts
import type { ComponentsOverrides, ComponentsVariants, Theme } from '@mui/material/styles'
import type { MuiColorInputProps } from 'mui-color-input'

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    MuiColorInput: 'root' | 'button' | 'popover'
  }

  interface ComponentsPropsList {
    MuiColorInput: Partial<MuiColorInputProps>
  }

  interface Components {
    MuiColorInput?: {
      defaultProps?: ComponentsPropsList['MuiColorInput']
      styleOverrides?: ComponentsOverrides<Theme>['MuiColorInput']
      variants?: ComponentsVariants['MuiColorInput']
    }
  }
}
```
