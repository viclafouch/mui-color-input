import React from 'react'
import type { SliderProps } from '@mui/material/Slider'
import { AlphaSliderStyled } from './alpha-slider.styled'

type AlphaSliderStyle = React.CSSProperties &
  Record<'--MuiColorInput-opaqueColor', string>

type AlphaSliderProps = SliderProps & {
  opaqueColor: string
}

export const AlphaSlider = ({
  opaqueColor,
  ...restSliderProps
}: AlphaSliderProps) => {
  const style: AlphaSliderStyle = {
    '--MuiColorInput-opaqueColor': opaqueColor
  }

  return (
    <AlphaSliderStyled
      className="MuiColorInput-AlphaSlider"
      style={style}
      {...restSliderProps}
    />
  )
}
