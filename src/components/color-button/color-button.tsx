import React from 'react'
import { BG_IMAGE_FALLBACK } from '@shared/constants/styles'
import type { MuiColorInputButtonProps } from '@shared/types/mui-color-input'
import { ColorButtonStyled } from './color-button.styled'

type ColorButtonProps = MuiColorInputButtonProps

export const ColorButton = ({
  bgColor,
  isBgColorValid,
  style,
  ...restButtonProps
}: ColorButtonProps) => {
  return (
    <ColorButtonStyled
      disableTouchRipple
      variant="text"
      {...restButtonProps}
      style={{
        backgroundColor: isBgColorValid ? bgColor : undefined,
        backgroundImage: isBgColorValid ? undefined : BG_IMAGE_FALLBACK,
        ...style
      }}
    />
  )
}
