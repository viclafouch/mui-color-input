import type React from 'react'
import Slider, { sliderClasses, type SliderProps } from '@mui/material/Slider'
import { styled } from '@mui/material/styles'

type ColorSliderStyledProps = SliderProps & {
  ownerState: object
}

const SLIDER_STYLES = {
  display: 'block',
  width: 'auto',
  height: 8,
  margin: '10px 3px 0',

  [`& .${sliderClasses.track}`]: {
    color: 'transparent',
    border: 0
  },

  [`& .${sliderClasses.thumb}`]: {
    backgroundColor: '#ffffff',
    border: '3px solid currentColor'
  }
}

export const HueSlider: React.ComponentType<ColorSliderStyledProps> = styled(
  Slider,
  { name: 'MuiColorInput', slot: 'hueSlider' }
)({
  ...SLIDER_STYLES,

  [`& .${sliderClasses.rail}`]: {
    opacity: 1,
    background:
      'linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)'
  }
})

export const AlphaSlider: React.ComponentType<ColorSliderStyledProps> = styled(
  Slider,
  { name: 'MuiColorInput', slot: 'alphaSlider' }
)({
  ...SLIDER_STYLES,

  [`& .${sliderClasses.rail}`]: {
    opacity: 1,
    background:
      'linear-gradient(to right, transparent, var(--MuiColorInput-opaqueColor))'
  }
})
