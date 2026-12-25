import type React from 'react'
import type {
  ColorFormats,
  ColorInput as MuiColorInputValue
} from '@ctrl/tinycolor'
import type { ButtonProps } from '@mui/material/Button'
import type { PopoverProps } from '@mui/material/Popover'
import type { SliderProps } from '@mui/material/Slider'
import type { TextFieldProps } from '@mui/material/TextField'
import type { MuiColorInputClasses } from '@shared/constants/classes'
import type { SlotPropsOf } from '@shared/helpers/slots'

export type { MuiColorInputValue }

export type MuiColorInputFormat = Extract<
  'hex' | 'rgb' | 'hex8' | 'hsl' | 'hsv',
  ColorFormats
>

export type MuiColorInputColors = {
  hex: string
  hsl: string
  hsv: string
  rgb: string
  hex8: string
}

export type MuiColorInputButtonProps = Omit<ButtonProps, 'children'> & {
  bgColor: string
  isBgColorValid: boolean
  ownerState: MuiColorInputOwnerState
}

type BaseTextFieldProps = Omit<
  TextFieldProps,
  | 'classes'
  | 'defaultValue'
  | 'inputProps'
  | 'InputProps'
  | 'multiline'
  | 'onChange'
  | 'select'
  | 'slotProps'
  | 'slots'
  | 'type'
  | 'value'
>

type AxisInputProps = Omit<
  React.ComponentProps<'input'>,
  'onChange' | 'type' | 'value'
>

type ColorSliderProps = Omit<
  SliderProps,
  'defaultValue' | 'max' | 'min' | 'onChange' | 'value'
>

export type MuiColorInputProps = BaseTextFieldProps & {
  value?: MuiColorInputValue
  defaultValue?: MuiColorInputValue
  fallbackValue?: MuiColorInputValue
  format?: MuiColorInputFormat
  adornmentPosition?: 'start' | 'end'
  disablePopover?: boolean
  hideAlpha?: boolean
  classes?: Partial<MuiColorInputClasses>
  onChange?: (value: string, colors: MuiColorInputColors) => void
  slots?: TextFieldProps['slots'] & {
    colorButton?: React.JSXElementConstructor<MuiColorInputButtonProps>
  }
  slotProps?: TextFieldProps['slotProps'] & {
    colorButton?: SlotPropsOf<ButtonProps, MuiColorInputOwnerState>
    popover?: SlotPropsOf<
      Partial<
        Omit<PopoverProps, 'anchorEl' | 'children' | 'keepMounted' | 'open'>
      >,
      MuiColorInputOwnerState
    >
    saturationInput?: SlotPropsOf<AxisInputProps, MuiColorInputOwnerState>
    brightnessInput?: SlotPropsOf<AxisInputProps, MuiColorInputOwnerState>
    hueSlider?: SlotPropsOf<ColorSliderProps, MuiColorInputOwnerState>
    alphaSlider?: SlotPropsOf<ColorSliderProps, MuiColorInputOwnerState>
  }
}

export type MuiColorInputOwnerState = MuiColorInputProps & {
  format: MuiColorInputFormat
  adornmentPosition: 'start' | 'end'
  disabled: boolean
  disablePopover: boolean
  hideAlpha: boolean
  isOpen: boolean
}
