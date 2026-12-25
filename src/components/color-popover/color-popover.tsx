import React from 'react'
import type { PopoverProps } from '@mui/material/Popover'
import { mergeSlotProps } from '@mui/material/utils'
import { Container, PopoverStyled } from './color-popover.styled'

type ColorPopoverProps = PopoverProps & {
  position: 'start' | 'end'
}

export const ColorPopover = ({
  children,
  className,
  id,
  position,
  slotProps,
  ...restPopoverProps
}: ColorPopoverProps) => {
  const horizontal = position === 'start' ? 'left' : 'right'

  return (
    <PopoverStyled
      className={`MuiColorInput-Popover ${className || ''}`}
      anchorOrigin={{ vertical: 'bottom', horizontal }}
      transformOrigin={{ vertical: 'top', horizontal }}
      slotProps={{
        ...slotProps,
        paper: mergeSlotProps(slotProps?.paper, {
          id,
          role: 'dialog',
          'aria-label': 'Color picker'
        })
      }}
      {...restPopoverProps}
    >
      <Container>{children}</Container>
    </PopoverStyled>
  )
}
