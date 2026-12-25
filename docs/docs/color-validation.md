---
description: Validate a color with matchIsValidColor.
sidebar_position: 2
---

# Color validation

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
