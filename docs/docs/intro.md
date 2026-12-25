---
sidebar_position: 1
slug: /getting-started
---

# Getting Started

## Install
```bash
npm install mui-color-input
```

This package requires the following peer dependencies:

- `@mui/material` >= 9.0.0
- `@emotion/react` >= 11.5.0
- `@emotion/styled` >= 11.3.0
- `react` >= 19.0.0
- `react-dom` >= 19.0.0

## Next.js integration

The components carry `'use client'`: import them from a Server Component or a Client Component, with nothing to configure.

## Simple usage

Here is a simple usage for using the component:

```jsx
import React from 'react'
import { MuiColorInput } from 'mui-color-input'

const MyComponent = () => {
  const [color, setColor] = React.useState('#ffffff')

  const handleChange = (color) => {
    setColor(color)
  }

  return (
    <MuiColorInput value={color} onChange={handleChange} />
  )
}
```

## Congratulations !

That's all, now let's deep dive into the [props](/docs/api-reference/).