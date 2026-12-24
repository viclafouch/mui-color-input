import React from 'react'
import {
  buildValueFromTinyColor,
  getSafeTinyColor
} from '@shared/helpers/format'
import type {
  MuiColorInputFormat,
  MuiColorInputValue
} from '@shared/types/mui-color-input'

const matchIsSameColor = (
  firstValue: MuiColorInputValue,
  secondValue: MuiColorInputValue
) => {
  const firstTinyColor = getSafeTinyColor(firstValue)
  const secondTinyColor = getSafeTinyColor(secondValue)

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
    const tinyColor = getSafeTinyColor(inputValue)

    if (tinyColor.isValid) {
      const reformatted = buildValueFromTinyColor(tinyColor, format)
      setInputValue(reformatted)
      setPreviousValue(reformatted)
    }
  }

  if (value !== previousValue && !matchIsSameColor(value, previousValue)) {
    const newValue = getSafeTinyColor(value).originalInput

    if (!Object.is(newValue, previousValue)) {
      setInputValue(newValue)
      setPreviousValue(newValue)
    }
  }

  return { inputValue, setInputValue, setPreviousValue }
}
