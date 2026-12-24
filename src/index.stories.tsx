import React from 'react'
import { action } from 'storybook/actions'
import type { ColorButtonProps } from '@components/color-button/color-button'
import { Button, createTheme, Icon, ThemeProvider } from '@mui/material'
import type { Decorator, Meta, StoryFn } from '@storybook/react-vite'
import {
  MuiColorInput,
  type MuiColorInputProps,
  type MuiColorInputValue
} from './index'

const theme = createTheme()

const withTheme: Decorator = (Story) => {
  return (
    <ThemeProvider theme={theme}>
      <Story />
    </ThemeProvider>
  )
}

const meta = {
  title: 'MuiColorInput',
  component: MuiColorInput,
  decorators: [withTheme]
} satisfies Meta<typeof MuiColorInput>

export default meta

type CustomAdornmentProps = ColorButtonProps

const CustomAdornment = ({ onClick, bgColor }: CustomAdornmentProps) => {
  return (
    <Button sx={{ backgroundColor: bgColor }} onClick={onClick}>
      <Icon />
    </Button>
  )
}

export const PrimaryLeft: StoryFn<typeof MuiColorInput> = () => {
  const [value, setValue] = React.useState<MuiColorInputValue>('')

  const handleChange = (
    ...argsChange: Parameters<NonNullable<MuiColorInputProps['onChange']>>
  ) => {
    action('onChange')(argsChange)
    setValue(argsChange[0])
  }

  return (
    <MuiColorInput
      color="warning"
      value={value}
      format="rgb"
      onChange={handleChange}
      adornmentPosition="start"
    />
  )
}

export const PrimaryRight: StoryFn<typeof MuiColorInput> = () => {
  const [value, setValue] = React.useState<MuiColorInputValue>('black')

  const handleChange = (
    ...argsChange: Parameters<NonNullable<MuiColorInputProps['onChange']>>
  ) => {
    action('onChange')(argsChange)
    setValue(argsChange[0])
  }

  return (
    <MuiColorInput
      color="warning"
      value={value}
      format="hex"
      fullWidth
      onChange={handleChange}
      adornmentPosition="end"
    />
  )
}

export const CustomButton: StoryFn<typeof MuiColorInput> = () => {
  const [value, setValue] = React.useState<MuiColorInputValue>('black')

  const handleChange = (
    ...argsChange: Parameters<NonNullable<MuiColorInputProps['onChange']>>
  ) => {
    action('onChange')(argsChange)
    setValue(argsChange[0])
  }

  return (
    <MuiColorInput
      color="warning"
      value={value}
      format="hex"
      onChange={handleChange}
      adornmentPosition="end"
      Adornment={CustomAdornment}
    />
  )
}
