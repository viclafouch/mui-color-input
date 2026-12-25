import type React from 'react'
import Slider, { sliderClasses, type SliderProps } from '@mui/material/Slider'
import { styled } from '@mui/material/styles'

export const HueSliderStyled: React.ComponentType<SliderProps> = styled(Slider)(
  {
    height: 8,

    [`& .${sliderClasses.rail}`]: {
      opacity: 1,
      background:
        'linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)'
    },

    [`& .${sliderClasses.track}`]: {
      color: 'transparent',
      border: 0
    },

    [`& .${sliderClasses.thumb}`]: {
      backgroundColor: '#ffffff',
      border: '3px solid currentColor'
    }
  }
)
