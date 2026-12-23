import React from 'react'
import type { ButtonProps } from '@mui/material/Button'
import { BG_IMAGE_FALLBACK } from '@shared/constants/styles'
import { Styled } from './color-button.styled'

export type ColorButtonProps = Omit<ButtonProps, 'children'> & {
  bgColor: string
  isBgColorValid: boolean
  disablePopover: boolean
}

export type ColorButtonElement = (props: ColorButtonProps) => React.ReactNode

export const ColorButton = ({
  bgColor,
  className,
  disablePopover,
  isBgColorValid,
  ...restButtonProps
}: ColorButtonProps) => {
  return (
    <Styled.Button
      disableTouchRipple
      style={{
        backgroundColor: isBgColorValid ? bgColor : undefined,
        backgroundImage: isBgColorValid ? undefined : BG_IMAGE_FALLBACK,
        cursor: disablePopover ? 'default' : undefined
      }}
      className={`MuiColorInput-Button ${className || ''}`}
      variant="text"
      disableElevation={false}
      {...restButtonProps}
    />
  )
}
