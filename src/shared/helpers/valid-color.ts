import { TinyColor } from '@ctrl/tinycolor'
import type { MuiColorInputValue } from '@shared/types/mui-color-input'

export function matchIsValidColor(color: MuiColorInputValue): boolean {
  return new TinyColor(color).isValid
}
