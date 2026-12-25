> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-color-input/llms.txt

# TypeScript

> Use MuiColorInput with its types, in a complete example.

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
