<div align="center">
  <img src="https://viclafouch.github.io/mui-color-input/img/logo.jpg" height="80" alt="" />
  <h1>MUI color input</h1>
  <p>A color input for <a href="https://mui.com/">MUI</a></p>
  <img src="https://github.com/viclafouch/mui-color-input/blob/main/mui-color-input.gif" width="100%" alt="The color input in use" />
</div>

```bash
npm install mui-color-input
```

It needs MUI 9 and React 19.

```jsx
import React from 'react'
import { MuiColorInput } from 'mui-color-input'

const MyComponent = () => {
  const [color, setColor] = React.useState('#1976d2')

  return <MuiColorInput format="hex" value={color} onChange={(newColor) => setColor(newColor)} />
}
```

[Documentation](https://viclafouch.github.io/mui-color-input/) · [llms.txt](https://viclafouch.github.io/mui-color-input/llms.txt) · [Releases](https://github.com/viclafouch/mui-color-input/releases) · [MIT License](https://github.com/viclafouch/mui-color-input/blob/main/LICENSE)
