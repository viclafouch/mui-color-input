import React from 'react'
import {
  AlphaSlider,
  HueSlider
} from '@components/color-slider/color-slider.styled'
import { ColorSpace } from '@components/color-space/color-space'
import { type HSV, type Numberify, TinyColor } from '@ctrl/tinycolor'
import { colorInputClasses } from '@shared/constants/classes'
import { MAX_HUE_DEGREES, PERCENT } from '@shared/constants/color'
import { buildValueFromTinyColor } from '@shared/helpers/format'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiColorInputOwnerState } from '@shared/types/mui-color-input'

type AlphaSliderStyle = React.CSSProperties &
  Record<'--MuiColorInput-opaqueColor', string>

type ColorPopoverBodyProps = {
  ownerState: MuiColorInputOwnerState
  color: TinyColor
  onChange: (value: string) => void
}

export const ColorPopoverBody = ({
  ownerState,
  color,
  onChange
}: ColorPopoverBodyProps) => {
  const { classes, format, hideAlpha, slotProps } = ownerState
  const alpha = color.getAlpha()
  const currentHex = color.toHex8String()
  const [previousHex, setPreviousHex] = React.useState(currentHex)
  const [hsv, setHsv] = React.useState<Numberify<HSV>>(() => {
    return color.toHsv()
  })

  if (currentHex !== previousHex) {
    setPreviousHex(currentHex)
    setHsv(color.toHsv())
  }

  const hueSliderProps = resolveSlotProps(slotProps?.hueSlider, ownerState)
  const alphaSliderProps = resolveSlotProps(slotProps?.alphaSlider, ownerState)
  const alphaSliderStyle: AlphaSliderStyle = {
    '--MuiColorInput-opaqueColor': color.clone().setAlpha(1).toRgbString(),
    ...alphaSliderProps?.style
  }

  const updateHsv = (change: Partial<Numberify<HSV>>) => {
    setHsv((previousHsv) => {
      return { ...previousHsv, ...change }
    })
    const newColor = new TinyColor({ ...hsv, ...change, a: alpha })
    const newValue = buildValueFromTinyColor(newColor, format)
    setPreviousHex(new TinyColor(newValue).toHex8String())
    onChange(newValue)
  }

  return (
    <>
      <ColorSpace ownerState={ownerState} hsv={hsv} onChange={updateHsv} />
      <HueSlider
        aria-label="Hue"
        getAriaValueText={(hue) => {
          return `${hue}°`
        }}
        {...hueSliderProps}
        ownerState={ownerState}
        className={joinClassNames(
          colorInputClasses.hueSlider,
          classes?.hueSlider,
          hueSliderProps?.className
        )}
        max={MAX_HUE_DEGREES}
        value={Math.round(hsv.h)}
        onChange={(_event, hue) => {
          updateHsv({ h: Number(hue) })
        }}
      />
      {!hideAlpha ? (
        <AlphaSlider
          aria-label="Alpha"
          getAriaValueText={(value) => {
            return `${Math.round(value * PERCENT)}%`
          }}
          step={0.01}
          {...alphaSliderProps}
          ownerState={ownerState}
          style={alphaSliderStyle}
          className={joinClassNames(
            colorInputClasses.alphaSlider,
            classes?.alphaSlider,
            alphaSliderProps?.className
          )}
          max={1}
          value={alpha}
          onChange={(_event, newAlpha) => {
            const newColor = color.clone().setAlpha(Number(newAlpha))
            onChange(buildValueFromTinyColor(newColor, format))
          }}
        />
      ) : null}
    </>
  )
}
