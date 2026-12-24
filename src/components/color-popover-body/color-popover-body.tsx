import React from 'react'
import { AlphaSlider } from '@components/alpha-slider/alpha-slider'
import { ColorSpace } from '@components/color-space/color-space'
import { HueSlider } from '@components/hue-slider/hue-slider'
import { type HSV, type Numberify, TinyColor } from '@ctrl/tinycolor'
import Box from '@mui/material/Box'
import {
  FULL_HUE_DEGREES,
  MAX_HUE_DEGREES,
  PERCENT
} from '@shared/constants/color'
import { buildValueFromTinyColor } from '@shared/helpers/format'
import { clampFromZero, matchIsNumber } from '@shared/helpers/number'
import type {
  MuiColorInputFormat,
  MuiColorInputProps
} from '@shared/types/mui-color-input'

type ColorPopoverBodyProps = {
  currentColor: TinyColor
  format: MuiColorInputFormat
  isAlphaHidden: MuiColorInputProps['isAlphaHidden']
  onChange: (value: string) => void
}

export const ColorPopoverBody = ({
  currentColor,
  format,
  onChange,
  isAlphaHidden
}: ColorPopoverBodyProps) => {
  const [currentHsv, setCurrentHsv] = React.useState<Numberify<HSV>>(
    currentColor.toHsv()
  )

  const handleChangeHue = (event: Event, hue: number | number[]) => {
    if (!matchIsNumber(hue)) {
      return
    }

    const newHue = clampFromZero(
      (FULL_HUE_DEGREES * hue) / PERCENT,
      MAX_HUE_DEGREES
    )
    setCurrentHsv((prevState) => {
      return {
        ...prevState,
        h: newHue
      }
    })
    const tinyColor = new TinyColor({
      ...currentHsv,
      a: currentColor.toHsv().a,
      h: newHue
    })
    onChange?.(buildValueFromTinyColor(tinyColor, format))
  }

  const handleChangeAlpha = (event: Event, alphaValue: number | number[]) => {
    if (!matchIsNumber(alphaValue)) {
      return
    }

    const tinyColor = currentColor.clone().setAlpha(alphaValue)
    onChange?.(buildValueFromTinyColor(tinyColor, format))
  }

  const handleChangeSpace = ({ s, v }: Pick<Numberify<HSV>, 's' | 'v'>) => {
    const tinyColor = new TinyColor({
      h: currentHsv.h,
      a: currentColor.toHsv().a,
      s,
      v
    })
    setCurrentHsv((prevState) => {
      return {
        ...prevState,
        s,
        v
      }
    })
    onChange?.(buildValueFromTinyColor(tinyColor, format))
  }

  return (
    <Box className="MuiColorInput-PopoverBody">
      <ColorSpace
        currentHue={currentHsv.h}
        hsv={currentHsv}
        onChange={handleChangeSpace}
      />
      <Box sx={{ mt: '10px', px: '3px' }}>
        <HueSlider
          min={0}
          max={100}
          step={1}
          onChange={handleChangeHue}
          aria-label="hue"
          value={(currentHsv.h * PERCENT) / FULL_HUE_DEGREES}
        />
      </Box>
      {!isAlphaHidden ? (
        <Box sx={{ mt: '10px', px: '3px' }}>
          <AlphaSlider
            min={0}
            max={1}
            step={0.01}
            aria-label="alpha"
            rgbColor={currentColor.toRgb()}
            onChange={handleChangeAlpha}
            value={currentColor.getAlpha()}
          />
        </Box>
      ) : null}
    </Box>
  )
}
