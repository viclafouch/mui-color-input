import React from 'react'
import type { RGB } from '@ctrl/tinycolor'
import type { SliderProps } from '@mui/material/Slider'
import { Styled } from './alpha-slider.styled'

type AlphaSliderStyle = React.CSSProperties &
  Record<'--rgb-r' | '--rgb-g' | '--rgb-b', RGB['r']>

type AlphaSliderProps = SliderProps & {
  rgbColor: RGB
}

export const AlphaSlider = ({
  rgbColor,
  style,
  className,
  ...restSliderProps
}: AlphaSliderProps) => {
  const sliderStyle: AlphaSliderStyle = {
    '--rgb-r': rgbColor.r,
    '--rgb-g': rgbColor.g,
    '--rgb-b': rgbColor.b,
    ...style
  }

  return (
    <Styled.Slider
      className={`MuiColorInput-AlphaSlider ${className || ''}`}
      style={sliderStyle}
      {...restSliderProps}
    />
  )
}
