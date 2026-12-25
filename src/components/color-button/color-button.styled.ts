import type React from 'react'
import Button, { type ButtonProps } from '@mui/material/Button'
import { styled } from '@mui/material/styles'

export const ColorButtonStyled: React.ComponentType<ButtonProps> = styled(
  Button,
  { name: 'MuiColorInput', slot: 'Button' }
)({
  backgroundSize: '8px 8px',
  backgroundPosition: '0 0, 4px 0, 4px -4px, 0px 4px',
  transition: 'none',
  boxShadow: '0 4px 6px rgb(50 50 93 / 0.11), 0 1px 3px rgb(0 0 0 / 0.08)',
  border: 0,
  borderRadius: 4,
  width: '24px',
  height: '24px',
  minWidth: 0
})
