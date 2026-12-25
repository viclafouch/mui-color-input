import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MuiColorInput } from './index'

describe('components/MuiColorInput on the server', () => {
  it('should render its value without a browser', () => {
    const html = renderToString(
      <MuiColorInput name="color" format="hex" defaultValue="rgb(255, 0, 0)" />
    )

    expect(html).toContain('name="color" value="#ff0000"')
  })
})
