import React from 'react'
import axe from 'axe-core'
import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import {
  colorInputClasses,
  matchIsValidColor,
  MuiColorInput,
  type MuiColorInputProps,
  type MuiColorInputValue
} from './index'

type ControlledColorInputProps = Partial<MuiColorInputProps>

const ControlledColorInput = ({
  value: initialValue = '#ff0000',
  format = 'hex',
  onChange,
  ...restProps
}: ControlledColorInputProps) => {
  const [value, setValue] = React.useState<MuiColorInputValue>(initialValue)

  return (
    <>
      <MuiColorInput
        {...restProps}
        value={value}
        format={format}
        onChange={(newValue, colors) => {
          setValue(newValue)
          onChange?.(newValue, colors)
        }}
      />
      <button type="button">Outside</button>
    </>
  )
}

function getInput() {
  return page.getByRole('textbox', { includeHidden: true })
}

function getColorSpace() {
  const colorSpace = document.querySelector<HTMLElement>(
    `.${colorInputClasses.colorSpace}`
  )

  if (!colorSpace) {
    throw new Error('The color space is not displayed')
  }

  return page.elementLocator(colorSpace)
}

function getSaturation() {
  return page.getByRole('slider', { name: 'Saturation' })
}

function getBrightness() {
  return page.getByRole('slider', { name: 'Brightness' })
}

async function openPicker() {
  await page.getByRole('button', { name: 'Open the color picker' }).click()
}

async function getViolations(container: Element) {
  const results = await axe.run(container, {
    runOnly: {
      type: 'tag',
      values: [
        'wcag2a',
        'wcag2aa',
        'wcag2aaa',
        'wcag21a',
        'wcag21aa',
        'wcag21aaa',
        'wcag22a',
        'wcag22aa',
        'wcag22aaa'
      ]
    },
    rules: { 'color-contrast-enhanced': { enabled: false } }
  })

  return results.violations
}

function countAnimations() {
  return document.getAnimations().length
}

describe('components/MuiColorInput value', () => {
  it('should reformat the displayed value when the format prop changes', async () => {
    const { rerender } = await render(
      <MuiColorInput value="#ff0000" format="hex" />
    )

    await expect.element(getInput()).toHaveValue('#ff0000')

    await rerender(<MuiColorInput value="#ff0000" format="rgb" />)

    await expect.element(getInput()).toHaveValue('rgb(255, 0, 0)')
  })

  it('should display the new value when the parent changes it', async () => {
    const { rerender } = await render(
      <MuiColorInput value="#ff0000" format="hex" />
    )
    await rerender(<MuiColorInput value="#00ff00" format="hex" />)

    await expect.element(getInput()).toHaveValue('#00ff00')
  })

  it('should keep the typed text when the parent sends back the same color', async () => {
    const { rerender } = await render(
      <MuiColorInput value="#ff0000" format="hex" />
    )
    await rerender(<MuiColorInput value="rgb(255, 0, 0)" format="hex" />)

    await expect.element(getInput()).toHaveValue('#ff0000')
  })

  it('should go back to the value when the parent refuses the change', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <MuiColorInput value="#ff0000" format="hex" onChange={handleChange} />
    )
    await getInput().click()
    await userEvent.keyboard('{End}a')

    expect(handleChange).toHaveBeenCalledTimes(1)
    await expect.element(getInput()).toHaveValue('#ff0000')
  })

  it.each(['', 'nothing', { r: 1 }])(
    'should become empty or invalid without a crash when the value becomes %o',
    async (value) => {
      const { rerender } = await render(<MuiColorInput value="#ff0000" />)

      // @ts-expect-error -- a JavaScript consumer can send a value that is no color
      await rerender(<MuiColorInput value={value} />)

      await expect.element(getInput()).not.toHaveValue('#ff0000')
    }
  )

  it('should give the typed color in every format, then write it in its own on blur', async () => {
    const handleChange = vi.fn(() => {})
    await render(<ControlledColorInput onChange={handleChange} />)
    await getInput().fill('blue')

    expect(handleChange).toHaveBeenCalledWith('#0000ff', {
      hex: '#0000ff',
      hex8: '#0000ffff',
      hsl: 'hsl(240, 100%, 50%)',
      hsv: 'hsv(240, 100%, 100%)',
      rgb: 'rgb(0, 0, 255)'
    })
    await expect.element(getInput()).toHaveValue('blue')

    await page.getByRole('button', { name: 'Outside' }).click()

    await expect.element(getInput()).toHaveValue('#0000ff')
  })

  it('should fall back on fallbackValue when an invalid color loses the focus', async () => {
    const handleChange = vi.fn(() => {})
    await render(
      <ControlledColorInput fallbackValue="#ffffff" onChange={handleChange} />
    )
    await getInput().fill('nothing')
    await page.getByRole('button', { name: 'Outside' }).click()

    await expect.element(getInput()).toHaveValue('#ffffff')
    expect(handleChange).toHaveBeenLastCalledWith(
      '#ffffff',
      expect.objectContaining({ hex: '#ffffff' })
    )
  })

  it.each(['#ff0000', 'hsl(0 100% 50%)', 'oklch(62.8% 0.258 29.23)'])(
    'should accept %s as a color',
    (color) => {
      expect(matchIsValidColor(color)).toBe(true)
    }
  )
})

describe('components/MuiColorInput picker', () => {
  it('should pick a color by dragging, even outside of the color space', async () => {
    await render(<ControlledColorInput />)
    await openPicker()
    const colorSpace = getColorSpace()
    await colorSpace.click({ position: { x: 0, y: 1 } })

    await expect.element(getInput()).toHaveValue('#fefefe')

    await userEvent.dragAndDrop(colorSpace, document.body, {
      targetPosition: { x: 1, y: 1 }
    })

    await expect.element(getInput()).toHaveValue('#ffffff')
  })

  it('should move on its two axes with the arrow keys', async () => {
    await render(<ControlledColorInput />)
    await openPicker()
    getSaturation().element().focus()
    await userEvent.keyboard('{ArrowLeft}')

    await expect.element(getInput()).toHaveValue('#ff0303')

    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}')

    await expect.element(getInput()).toHaveValue('#e60202')
    await expect
      .element(getSaturation())
      .toHaveAttribute('aria-valuetext', '99%')
    await expect
      .element(getBrightness())
      .toHaveAttribute('aria-valuetext', '90%')
  })

  it('should change the hue and the alpha with their sliders', async () => {
    await render(<ControlledColorInput format="hex8" />)
    await openPicker()
    page.getByRole('slider', { name: 'Alpha' }).element().focus()
    await userEvent.keyboard('{Home}')

    await expect.element(getInput()).toHaveValue('#ff000000')

    page.getByRole('slider', { name: 'Hue' }).element().focus()
    await userEvent.keyboard('{End}')

    await expect.element(getInput()).toHaveValue('#ff000400')
  })

  it('should keep the hue of a black color when its alpha changes', async () => {
    await render(<ControlledColorInput value="#000000ff" format="hex8" />)
    await openPicker()
    const hue = page.getByRole('slider', { name: 'Hue' })
    hue.element().focus()
    await userEvent.keyboard('{End}')

    await expect.element(hue).toHaveValue('359')

    page.getByRole('slider', { name: 'Alpha' }).element().focus()
    await userEvent.keyboard('{Home}')

    await expect.element(getInput()).toHaveValue('#00000000')
    await expect.element(hue).toHaveValue('359')
  })

  it('should close with Escape, then give the focus back to the button', async () => {
    const inputRef = React.createRef<HTMLInputElement>()
    await render(
      <ControlledColorInput
        inputRef={inputRef}
        slotProps={{ popover: { id: 'mine' } }}
      />
    )
    await openPicker()

    await expect
      .element(page.getByRole('dialog', { name: 'Color picker' }))
      .toBeVisible()

    await userEvent.keyboard('{Escape}')

    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await expect
      .element(page.getByRole('button', { name: 'Open the color picker' }))
      .toHaveFocus()
    expect(inputRef.current).toBe(getInput().element())
  })

  it('should render no button with disablePopover', async () => {
    await render(<MuiColorInput value="#ff0000" disablePopover />)

    expect(page.getByRole('button')).toHaveLength(0)
  })
})

describe('components/MuiColorInput integration', () => {
  it('should keep its own value and send it with the form', async () => {
    await render(
      <form>
        <MuiColorInput name="color" format="hex" defaultValue="#ff0000" />
      </form>
    )
    await getInput().fill('lime')
    const [form] = document.forms

    expect(new FormData(form).get('color')).toBe('#00ff00')

    form?.reset()

    await expect.element(getInput()).toHaveValue('#ff0000')
  })

  it('should customize its button and translate its picker with the slots', async () => {
    await render(
      <ControlledColorInput
        slots={{
          colorButton: ({ onClick, bgColor }) => {
            return (
              <button type="button" onClick={onClick}>
                {bgColor}
              </button>
            )
          }
        }}
        slotProps={{
          hueSlider: { 'aria-label': 'Teinte' },
          saturationInput: ({ format }) => {
            return { 'aria-label': `Saturation (${format})` }
          }
        }}
      />
    )
    await page.getByRole('button', { name: '#ff0000' }).click()

    await expect
      .element(page.getByRole('slider', { name: 'Teinte' }))
      .toBeInTheDocument()
    await expect
      .element(page.getByRole('slider', { name: 'Saturation (hex)' }))
      .toBeInTheDocument()
  })

  it('should merge a slotProps function of the consumer', async () => {
    await render(
      <MuiColorInput
        value="#ff0000"
        slotProps={{
          input: () => {
            return { className: 'from-consumer' }
          }
        }}
      />
    )

    expect(
      page.getByRole('button').element().closest('.MuiInputBase-root')
    ).toHaveClass('from-consumer')
  })

  it('should read its default props from the theme', async () => {
    const components = {
      MuiButton: {},
      MuiColorInput: {
        defaultProps: { format: 'hsl' },
        styleOverrides: {
          root: {
            variants: [{ props: { format: 'hsl' }, style: { opacity: 0.5 } }]
          }
        }
      }
    }
    const theme = createTheme({ components })
    await render(
      <ThemeProvider theme={theme}>
        <MuiColorInput
          value="rgb(255, 0, 0)"
          classes={{ root: 'from-consumer' }}
        />
      </ThemeProvider>
    )
    await getInput().click()
    await userEvent.tab()

    await expect.element(getInput()).toHaveValue('hsl(0, 100%, 50%)')
    expect(document.querySelector('.from-consumer')).toHaveStyle({
      opacity: '0.5'
    })
  })

  it('should meet accessibility standard WCAG 2.2 AAA, its picker too', async () => {
    const { container } = await render(
      <MuiColorInput label="Color" value="#ff000080" format="hex8" />
    )

    expect(await getViolations(container)).toStrictEqual([])

    await openPicker()

    await expect.poll(countAnimations).toBe(0)
    expect(await getViolations(document.body)).toStrictEqual([])
  })
})
