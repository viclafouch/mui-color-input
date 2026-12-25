import React from 'react'
import type { HSV, Numberify } from '@ctrl/tinycolor'
import { useForkRef } from '@mui/material/utils'
import { colorInputClasses } from '@shared/constants/classes'
import { PERCENT } from '@shared/constants/color'
import { ARROW_COLOR_SPACE } from '@shared/constants/event'
import { matchIsArrowKey } from '@shared/helpers/event'
import { clampToUnit } from '@shared/helpers/number'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiColorInputOwnerState } from '@shared/types/mui-color-input'
import { AxisInput, Space, Thumb } from './color-space.styled'

const KEYBOARD_STEP = 0.01
const SHIFT_KEY_STEPS_COUNT = 10

type SaturationAndValue = Pick<Numberify<HSV>, 's' | 'v'>

type ColorSpaceProps = {
  ownerState: MuiColorInputOwnerState
  hsv: Numberify<HSV>
  onChange: (saturationAndValue: SaturationAndValue) => void
}

export const ColorSpace = ({ ownerState, hsv, onChange }: ColorSpaceProps) => {
  const { classes, slotProps } = ownerState
  const saturationInputProps = resolveSlotProps(
    slotProps?.saturationInput,
    ownerState
  )
  const brightnessInputProps = resolveSlotProps(
    slotProps?.brightnessInput,
    ownerState
  )
  const saturationInputRef = React.useRef<HTMLInputElement>(null)
  const handleSaturationInputRef = useForkRef(
    saturationInputRef,
    saturationInputProps?.ref
  )
  const [isActive, setIsActive] = React.useState(false)

  const moveThumb = (event: React.PointerEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect()

    onChange({
      s: clampToUnit((event.clientX - left) / width),
      v: clampToUnit(1 - (event.clientY - top) / height)
    })
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    saturationInputRef.current?.focus()
    moveThumb(event)
    setIsActive(true)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      moveThumb(event)
    }
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!matchIsArrowKey(event.key)) {
      return
    }

    event.preventDefault()
    const { type, value } = ARROW_COLOR_SPACE[event.key]
    const step = event.shiftKey ? SHIFT_KEY_STEPS_COUNT : 1
    onChange({
      s: hsv.s,
      v: hsv.v,
      [type]: clampToUnit(hsv[type] + value * step * KEYBOARD_STEP)
    })
  }

  const saturationInPercent = hsv.s * PERCENT
  const valueInPercent = hsv.v * PERCENT

  return (
    <Space
      className={joinClassNames(
        colorInputClasses.colorSpace,
        classes?.colorSpace
      )}
      style={{ backgroundColor: `hsl(${hsv.h} 100% 50%)` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onLostPointerCapture={() => {
        setIsActive(false)
      }}
      onKeyDown={handleKeyDown}
    >
      <Thumb
        className={joinClassNames(
          colorInputClasses.thumb,
          isActive && colorInputClasses.thumbActive,
          classes?.thumb,
          isActive && classes?.thumbActive
        )}
        style={{
          left: `${saturationInPercent}%`,
          bottom: `${valueInPercent}%`
        }}
      >
        <AxisInput
          aria-label="Saturation"
          aria-valuetext={`${Math.round(saturationInPercent)}%`}
          {...saturationInputProps}
          ref={handleSaturationInputRef}
          type="range"
          value={Math.round(saturationInPercent)}
          onChange={(event) => {
            onChange({ s: event.target.valueAsNumber / PERCENT, v: hsv.v })
          }}
        />
        <AxisInput
          tabIndex={-1}
          aria-label="Brightness"
          aria-orientation="vertical"
          aria-valuetext={`${Math.round(valueInPercent)}%`}
          {...brightnessInputProps}
          type="range"
          value={Math.round(valueInPercent)}
          onChange={(event) => {
            onChange({ s: hsv.s, v: event.target.valueAsNumber / PERCENT })
          }}
        />
      </Thumb>
    </Space>
  )
}
