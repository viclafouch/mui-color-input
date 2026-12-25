import React from 'react'
import type { PopoverProps } from '@mui/material/Popover'
import { useTheme } from '@mui/material/styles'
import { mergeSlotProps } from '@mui/material/utils'
import { colorInputClasses } from '@shared/constants/classes'
import { joinClassNames, resolveSlotProps } from '@shared/helpers/slots'
import type { MuiColorInputOwnerState } from '@shared/types/mui-color-input'
import { Container, PopoverStyled } from './color-popover.styled'

type ColorPopoverProps = {
  id: string
  ownerState: MuiColorInputOwnerState
  anchorEl: Element | null
  onClose: () => void
  children: React.ReactNode
}

export const ColorPopover = ({
  id,
  ownerState,
  anchorEl,
  onClose,
  children
}: ColorPopoverProps) => {
  const { adornmentPosition, classes, slotProps, isOpen } = ownerState
  const popoverProps: Partial<PopoverProps> | undefined = resolveSlotProps(
    slotProps?.popover,
    ownerState
  )
  const isRtl = useTheme().direction === 'rtl'
  const isRight = (adornmentPosition === 'end') !== isRtl
  const horizontal = isRight ? 'right' : 'left'

  return (
    <PopoverStyled
      anchorOrigin={{ vertical: 'bottom', horizontal }}
      transformOrigin={{ vertical: 'top', horizontal }}
      {...popoverProps}
      ownerState={ownerState}
      open={isOpen}
      keepMounted={false}
      anchorEl={anchorEl}
      onClose={(event, reason) => {
        popoverProps?.onClose?.(event, reason)
        onClose()
      }}
      className={joinClassNames(
        colorInputClasses.popover,
        classes?.popover,
        popoverProps?.className
      )}
      slotProps={{
        ...popoverProps?.slotProps,
        paper: mergeSlotProps(popoverProps?.slotProps?.paper, {
          id,
          role: 'dialog',
          'aria-label': 'Color picker'
        })
      }}
    >
      <Container>{children}</Container>
    </PopoverStyled>
  )
}
