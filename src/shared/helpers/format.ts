import { type ColorInput, TinyColor } from '@ctrl/tinycolor'
import type {
  MuiColorInputColors,
  MuiColorInputFormat
} from '@shared/types/mui-color-input'

export function buildValueFromTinyColor(
  tinyColor: TinyColor,
  format: MuiColorInputFormat
): string {
  if (tinyColor.isValid) {
    return tinyColor.toString(format)
  }

  const { originalInput } = tinyColor

  return typeof originalInput === 'string' ? originalInput : ''
}

export function buildColors(value: string): MuiColorInputColors {
  const tinyColor = new TinyColor(value)

  if (!tinyColor.isValid) {
    return { hex: '', hsv: '', hsl: '', rgb: '', hex8: '' }
  }

  return {
    hex: tinyColor.toHexString(),
    hsv: tinyColor.toHsvString(),
    hsl: tinyColor.toHslString(),
    rgb: tinyColor.toRgbString(),
    hex8: tinyColor.toHex8String()
  }
}

export function stringifyInputValue(inputValue: ColorInput): string {
  return typeof inputValue === 'string'
    ? inputValue
    : new TinyColor(inputValue).toString()
}
