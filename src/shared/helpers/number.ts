export function clampFromZero(value: number, max: number): number {
  return Math.max(0, Math.min(value, max))
}

export function matchIsNumber(value: unknown): value is number {
  return typeof value === 'number'
}

export function roundToInteger(value: number): number {
  const formattedValue = value.toLocaleString('en', {
    useGrouping: false,
    maximumFractionDigits: 0
  })

  return Number(formattedValue)
}
