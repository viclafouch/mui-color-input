import type React from 'react'
import { styled } from '@mui/material/styles'
import { colorInputClasses } from '@shared/constants/classes'

export const Space: React.ComponentType<React.ComponentProps<'div'>> = styled(
  'div'
)({
  position: 'relative',
  width: '100%',
  height: '180px',
  touchAction: 'none',
  backgroundImage:
    'linear-gradient(to top, #000000, transparent), linear-gradient(to right, #ffffff, transparent) /*! @noflip */'
})

export const Thumb: React.ComponentType<React.ComponentProps<'div'>> = styled(
  'div'
)({
  position: 'absolute',
  width: '20px',
  height: '20px',
  boxSizing: 'border-box',
  border: '3px solid #ffffff',
  borderRadius: '50%',
  translate: '-50% 50%',
  transition: 'box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1)',

  '@media (hover: hover)': {
    '&:hover': {
      boxShadow: '0 0 0 4px rgb(255 255 255 / 0.16)'
    }
  },

  [`&.${colorInputClasses.thumbActive}`]: {
    boxShadow: '0 0 0 8px rgb(255 255 255 / 0.16)'
  },

  '&:has(:focus-visible)': {
    boxShadow: '0 0 0 3px #000000'
  },

  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none'
  }
})

export const AxisInput: React.ComponentType<React.ComponentProps<'input'>> =
  styled('input')({
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    margin: 0,
    opacity: 0,
    pointerEvents: 'none'
  })
