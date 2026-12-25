import React from 'react'
import { TinyColor } from '@ctrl/tinycolor'
import { buildValueFromTinyColor } from '@shared/helpers/format'
import type {
  MuiColorInputFormat,
  MuiColorInputValue
} from '@shared/types/mui-color-input'

const matchIsSameColor = (
  firstValue: MuiColorInputValue,
  secondValue: MuiColorInputValue
) => {
  const firstTinyColor = new TinyColor(firstValue)
  const secondTinyColor = new TinyColor(secondValue)

  return (
    firstTinyColor.isValid &&
    secondTinyColor.isValid &&
    firstTinyColor.equals(secondTinyColor)
  )
}

export function useInputValue(
  value: MuiColorInputValue,
  format: MuiColorInputFormat
) {
  const [inputValue, setInputValue] = React.useState<MuiColorInputValue>(value)
  const [previousValue, setPreviousValue] =
    React.useState<MuiColorInputValue>(value)
  const [previousFormat, setPreviousFormat] = React.useState(format)

  if (format !== previousFormat) {
    setPreviousFormat(format)
    const tinyColor = new TinyColor(inputValue)

    if (tinyColor.isValid) {
      const reformatted = buildValueFromTinyColor(tinyColor, format)
      setInputValue(reformatted)
      setPreviousValue(reformatted)
    }
  }

  if (value !== previousValue && !matchIsSameColor(value, previousValue)) {
    const newValue = new TinyColor(value).originalInput

    if (!Object.is(newValue, previousValue)) {
      setInputValue(newValue)
      setPreviousValue(newValue)
    }
  }

  return { inputValue, setInputValue, setPreviousValue }
}
