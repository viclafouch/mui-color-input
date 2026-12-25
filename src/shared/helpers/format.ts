import { type ColorInput, TinyColor } from '@ctrl/tinycolor'
import type {
  MuiColorInputColors,
  MuiColorInputFormat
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
