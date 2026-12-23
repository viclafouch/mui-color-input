import {
  type ColorInput,
  TinyColor,
  type TinyColorOptions
} from '@ctrl/tinycolor'
import { matchIsString } from '@shared/helpers/string'
import type {
  MuiColorInputFormat,
  MuiColorInputValue
} from '@shared/types/mui-color-input'

export function buildValueFromTinyColor(
  tinyColor: TinyColor,
  format: MuiColorInputFormat
): string {
  return tinyColor.isValid
    ? tinyColor.toString(format)
    : // oxlint-disable-next-line typescript/no-base-to-string -- onChange already sends this string for an invalid color object
      tinyColor.originalInput.toString()
}

export function getSafeTinyColor(
  color?: MuiColorInputValue,
  options?: Partial<TinyColorOptions>
): TinyColor {
  return new TinyColor(color, options)
}

export function stringifyInputValue(inputValue: ColorInput): string {
  if (matchIsString(inputValue)) {
    return inputValue
  }

  const tinyColor = new TinyColor(inputValue)

  return tinyColor.toString()
}
