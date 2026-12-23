import React from 'react'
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
})
