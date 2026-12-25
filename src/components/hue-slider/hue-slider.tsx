import React from 'react'
import type { SliderProps } from '@mui/material/Slider'
import { HueSliderStyled } from './hue-slider.styled'

type HueSliderProps = SliderProps

export const HueSlider = (props: HueSliderProps) => {
  return <HueSliderStyled className="MuiColorInput-HueSlider" {...props} />
}
