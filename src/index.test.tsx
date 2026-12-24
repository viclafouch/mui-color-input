import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  MuiColorInput,
  type MuiColorInputColors,
  type MuiColorInputFormat,
  type MuiColorInputProps
} from './index'

type MuiColorInputWrapperProps = Partial<MuiColorInputProps>

const MuiColorInputWrapper = ({
  onChange,
  ...rest
}: MuiColorInputWrapperProps) => {
  const [state, setState] = React.useState('')

  const handleChange = (newValue: string, colors: MuiColorInputColors) => {
    setState(newValue)
    onChange?.(newValue, colors)
  }

  return (
    <MuiColorInput
      value={state}
      adornmentPosition="start"
      onChange={handleChange}
      {...rest}
    />
  )
}

type FormatSwitcherProps = {
  initialValue: string
  initialFormat: MuiColorInputFormat
  nextFormat: MuiColorInputFormat
}

const FormatSwitcher = ({
  initialValue,
  initialFormat,
  nextFormat
}: FormatSwitcherProps) => {
  const [format, setFormat] = React.useState(initialFormat)

  return (
    <>
      <MuiColorInput value={initialValue} format={format} />
      <button
        type="button"
        onClick={() => {
          setFormat(nextFormat)
        }}
      >
        Switch
      </button>
    </>
  )
}

describe('components/MuiColorInput', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should render a text input with a color button', () => {
    render(<MuiColorInputWrapper />)

    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('should reformat the displayed value when the format prop changes', async () => {
    const user = userEvent.setup()

    render(
      <FormatSwitcher
        initialValue="#ff0000"
        initialFormat="hex"
        nextFormat="rgb"
      />
    )

    const input = screen.getByRole('textbox')

    expect(input).toHaveValue('#ff0000')

    await user.click(screen.getByRole('button', { name: 'Switch' }))

    await waitFor(() => {
      expect(input).toHaveValue('rgb(255, 0, 0)')
    })
  })

  it('should display the new value when the parent changes it', () => {
    const { rerender } = render(<MuiColorInput value="#ff0000" format="hex" />)

    rerender(<MuiColorInput value="#00ff00" format="hex" />)

    expect(screen.getByRole('textbox')).toHaveValue('#00ff00')
  })

  it('should keep the typed text when the parent sends back the same color', () => {
    const { rerender } = render(<MuiColorInput value="#ff0000" format="hex" />)

    rerender(<MuiColorInput value="rgb(255, 0, 0)" format="hex" />)

    expect(screen.getByRole('textbox')).toHaveValue('#ff0000')
  })

  it('should display the new value when the parent changes the value and the format', () => {
    const { rerender } = render(<MuiColorInput value="#ff0000" format="hex" />)

    rerender(<MuiColorInput value="rgb(0, 255, 0)" format="rgb" />)

    expect(screen.getByRole('textbox')).toHaveValue('rgb(0, 255, 0)')
  })

  it('should go back to the value when the parent refuses the change', async () => {
    const user = userEvent.setup()
    const callbackOnChange = vi.fn(() => {})
    render(
      <MuiColorInput value="#ff0000" format="hex" onChange={callbackOnChange} />
    )

    await user.type(screen.getByRole('textbox'), 'a')

    expect(callbackOnChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('textbox')).toHaveValue('#ff0000')
  })

  it.each([undefined, 'not a color', { r: 1 }])(
    'should become empty or invalid without a crash when the value becomes %o',
    (value) => {
      const { rerender } = render(<MuiColorInput value="#ff0000" />)

      // @ts-expect-error -- a JavaScript consumer can send a value that is no color
      rerender(<MuiColorInput value={value} />)

      expect(screen.getByRole('textbox')).not.toHaveValue('#ff0000')
    }
  )
})
