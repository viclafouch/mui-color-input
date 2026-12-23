import React from 'react'
import type { SliderProps } from '@mui/material/Slider'
import { Styled } from './hue-slider.styled'

type HueSliderProps = SliderProps

export const HueSlider = ({
  className,
  ...restSliderProps
}: HueSliderProps) => {
  return (
    <Styled.Slider
      className={`MuiColorInput-HueSlider ${className || ''}`}
      {...restSliderProps}
    />
  )
}
