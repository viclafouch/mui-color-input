export function clampToUnit(value: number): number {
  return Math.max(0, Math.min(value, 1))
}
