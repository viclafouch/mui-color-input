import generateUtilityClasses from '@mui/material/generateUtilityClasses'

export const colorInputClasses = generateUtilityClasses('MuiColorInput', [
  'root',
  'colorButton',
  'popover',
  'colorSpace',
  'thumb',
  'thumbActive',
  'hueSlider',
  'alphaSlider'
])

export type MuiColorInputClasses = typeof colorInputClasses
