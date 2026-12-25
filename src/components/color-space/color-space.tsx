import React from 'react'
import type { HSV, Numberify } from '@ctrl/tinycolor'
import { PERCENT } from '@shared/constants/color'
import { ARROW_COLOR_SPACE } from '@shared/constants/event'
import { matchIsArrowKey } from '@shared/helpers/event'
import { clampFromZero } from '@shared/helpers/number'
import { AxisInput, Space, Thumb } from './color-space.styled'

const KEYBOARD_STEP = 0.01
const SHIFT_KEY_STEPS_COUNT = 10

type SaturationAndValue = Pick<Numberify<HSV>, 's' | 'v'>

type ColorSpaceProps = {
  hsv: Numberify<HSV>
  onChange: (saturationAndValue: SaturationAndValue) => void
}

export const ColorSpace = ({ hsv, onChange }: ColorSpaceProps) => {
  const saturationInputRef = React.useRef<HTMLInputElement>(null)
  const [isActive, setIsActive] = React.useState(false)

  const moveThumb = (event: React.PointerEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect()

    onChange({
      s: clampFromZero((event.clientX - left) / width, 1),
      v: clampFromZero(1 - (event.clientY - top) / height, 1)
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
      [type]: clampFromZero(hsv[type] + value * step * KEYBOARD_STEP, 1)
    })
  }

  const saturationInPercent = hsv.s * PERCENT
  const valueInPercent = hsv.v * PERCENT

  return (
    <Space
      className="MuiColorInput-ColorSpace"
      style={{ backgroundColor: `hsl(${hsv.h} 100% 50%)` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onLostPointerCapture={() => {
        setIsActive(false)
      }}
      onKeyDown={handleKeyDown}
    >
      <Thumb
        className={isActive ? 'MuiColorInput-Thumb-active' : ''}
        style={{
          left: `${saturationInPercent}%`,
          bottom: `${valueInPercent}%`
        }}
      >
        <AxisInput
          ref={saturationInputRef}
          type="range"
          aria-label="Saturation"
          aria-valuetext={`${Math.round(saturationInPercent)}%`}
          value={Math.round(saturationInPercent)}
          onChange={(event) => {
            onChange({ s: event.target.valueAsNumber / PERCENT, v: hsv.v })
          }}
        />
        <AxisInput
          type="range"
          tabIndex={-1}
          aria-label="Brightness"
          aria-orientation="vertical"
          aria-valuetext={`${Math.round(valueInPercent)}%`}
          value={Math.round(valueInPercent)}
          onChange={(event) => {
            onChange({ s: hsv.s, v: event.target.valueAsNumber / PERCENT })
          }}
        />
      </Thumb>
    </Space>
  )
}
