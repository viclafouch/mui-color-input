> For AI agents: the index of this documentation is at https://viclafouch.github.io/mui-color-input/llms.txt

# Color validation

> Validate a color with matchIsValidColor.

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
