import React from 'react'
import { action } from 'storybook/actions'
import Button from '@mui/material/Button'
import preview from '@storybook-config/preview'
import {
  type MuiColorButtonProps,
  MuiColorInput,
  type MuiColorInputProps,
  type MuiColorInputValue
} from './index'

const meta = preview.meta({
  title: 'MuiColorInput',
  component: MuiColorInput
})

type ControlledColorInputProps = Partial<MuiColorInputProps>

const ControlledColorInput = (props: ControlledColorInputProps) => {
  const [value, setValue] = React.useState<MuiColorInputValue>('#1976d2')

  return (
    <MuiColorInput
      label="Color"
      {...props}
      value={value}
      onChange={(newValue, colors) => {
        action('onChange')(newValue, colors)
        setValue(newValue)
      }}
    />
  )
}

type CustomAdornmentProps = MuiColorButtonProps

const CustomAdornment = ({ onClick, bgColor }: CustomAdornmentProps) => {
  return (
    <Button sx={{ backgroundColor: bgColor }} onClick={onClick}>
      Pick
    </Button>
  )
}

export const Primary = meta.story({
  render: () => {
    return <ControlledColorInput />
  }
})

export const EndAdornment = meta.story({
  render: () => {
    return <ControlledColorInput format="hex" adornmentPosition="end" />
  }
})

export const CustomButton = meta.story({
  render: () => {
    return <ControlledColorInput format="hex" Adornment={CustomAdornment} />
  }
})
