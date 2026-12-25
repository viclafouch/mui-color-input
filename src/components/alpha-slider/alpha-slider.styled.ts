import type React from 'react'
import Slider, { sliderClasses, type SliderProps } from '@mui/material/Slider'
import { styled } from '@mui/material/styles'

export const AlphaSliderStyled: React.ComponentType<SliderProps> = styled(
  Slider
)({
  height: 8,

  [`& .${sliderClasses.rail}`]: {
    opacity: 1,
    background:
      'linear-gradient(to right, transparent, var(--MuiColorInput-opaqueColor))'
  },

  [`& .${sliderClasses.track}`]: {
    color: 'transparent',
    border: 0
  },

  [`& .${sliderClasses.thumb}`]: {
    backgroundColor: '#ffffff',
    border: '3px solid currentColor'
  }
})
