import React from 'react'
import type { HSV, Numberify } from '@ctrl/tinycolor'
import { PERCENT } from '@shared/constants/color'
import { ARROW_COLOR_SPACE } from '@shared/constants/event'
import { matchIsArrowKey } from '@shared/helpers/event'
import { clamp, round } from '@shared/helpers/number'
import { getNewThumbPosition } from '@shared/helpers/space'
import { useEvent } from '@shared/hooks/use-event'
import { Styled } from './color-space.styled'

const KEYBOARD_STEP = 0.01
const SHIFT_KEY_STEPS_COUNT = 10

type ColorSpaceProps = {
  hsv: Numberify<HSV>
  currentHue: number
  onChange: (args: Pick<Numberify<HSV>, 's' | 'v'>) => void
}

export const ColorSpace = ({ hsv, onChange, currentHue }: ColorSpaceProps) => {
  const isPointerDown = React.useRef<boolean>(false)
  const spaceRef = React.useRef<HTMLDivElement>(null)
  const [isActive, setIsActive] = React.useState<boolean>(false)

  const moveThumb = useEvent((clientX: number, clientY: number) => {
    if (!spaceRef.current) {
      return
    }

    const { x, y } = getNewThumbPosition(spaceRef.current, clientX, clientY)
    onChange({
      s: x,
      v: y
    })

    if (spaceRef.current && document.activeElement !== spaceRef.current) {
      spaceRef.current.focus()
    }
  })

  const handlePointerUp = React.useCallback(() => {
    if (isPointerDown.current) {
      isPointerDown.current = false
      setIsActive(false)
    }
  }, [])

  const handlePointerMove = React.useCallback(
    (event: PointerEvent) => {
      if (isPointerDown.current) {
        moveThumb(event.clientX, event.clientY)
      }
    },
    [moveThumb]
  )

  React.useEffect(() => {
    document.addEventListener('pointermove', handlePointerMove, false)
    document.addEventListener('pointerup', handlePointerUp, false)

    return () => {
      document.removeEventListener('pointermove', handlePointerMove, false)
      document.removeEventListener('pointerup', handlePointerUp, false)
    }
  }, [handlePointerUp, handlePointerMove])

  const handlePointerDown = (
    event: React.MouseEvent<HTMLDivElement, PointerEvent>
  ) => {
    event.preventDefault()
    isPointerDown.current = true
    moveThumb(event.clientX, event.clientY)
    setIsActive(true)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (matchIsArrowKey(event.key)) {
      event.preventDefault()
      const { type, value } = ARROW_COLOR_SPACE[event.key]
      const step = event.shiftKey ? SHIFT_KEY_STEPS_COUNT : 1
      const previousHsvTypeValue = type === 'hsvS' ? hsv.s : hsv.v
      const newHsvTypeValue = clamp(
        previousHsvTypeValue + value * step * KEYBOARD_STEP,
        0,
        1
      )
      setIsActive(true)
      onChange({
        s: type === 'hsvS' ? newHsvTypeValue : hsv.s,
        v: type === 'hsvV' ? newHsvTypeValue : hsv.v
      })
    }
  }

  const saturationInPercent = hsv.s * PERCENT
  const valueInPercent = hsv.v * PERCENT

  return (
    <Styled.Space
      onPointerDown={handlePointerDown}
      ref={spaceRef}
      className="MuiColorInput-ColorSpace"
      style={{
        backgroundColor: `hsl(${currentHue} 100% 50%)`,
        touchAction: 'none'
      }}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role, jsx-a11y/role-has-required-aria-props -- the published DOM is a div that moves on two axes
      role="slider"
      aria-valuetext={`Saturation ${round(
        saturationInPercent,
        0,
        0
      )}%, Brightness ${round(valueInPercent, 0, 0)}%`}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <Styled.Thumb
        aria-label="Color space thumb"
        className={isActive ? 'MuiColorInput-Thumb-active' : ''}
        style={{
          left: `${saturationInPercent}%`,
          bottom: `${valueInPercent}%`
        }}
      />
    </Styled.Space>
  )
}
