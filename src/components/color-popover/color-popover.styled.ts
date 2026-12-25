import type React from 'react'
import Popover, { type PopoverProps } from '@mui/material/Popover'
import { styled } from '@mui/material/styles'

type PopoverStyledProps = PopoverProps & {
  ownerState: object
}

export const PopoverStyled: React.ComponentType<PopoverStyledProps> = styled(
  Popover,
  { name: 'MuiColorInput', slot: 'popover' }
)({})

export const Container: React.ComponentType<React.ComponentProps<'div'>> =
  styled('div')(({ theme }) => {
    return {
      width: 300,
      padding: theme.spacing(1)
    }
  })
