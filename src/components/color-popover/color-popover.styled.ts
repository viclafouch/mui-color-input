import type React from 'react'
import Popover, { type PopoverProps } from '@mui/material/Popover'
import { styled } from '@mui/material/styles'

export const PopoverStyled: React.ComponentType<PopoverProps> = styled(
  Popover,
  { name: 'MuiColorInput', slot: 'Popover' }
)({})

export const Container: React.ComponentType<React.ComponentProps<'div'>> =
  styled('div')({
    width: 300,
    padding: 8
  })
