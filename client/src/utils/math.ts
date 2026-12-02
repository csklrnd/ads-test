import type { UnitSystem } from '../config'

export function convertTemp(celsius: number, units: UnitSystem): number {
  if (units === 'si') return celsius
  return Number(((celsius * 9) / 5 + 32).toFixed(2))
}

export function convertPrecipitation(mm: number, units: UnitSystem): number {
  if (units === 'si') return mm
  return Number((mm / 25.4).toFixed(2))
}

export function calculateMode(values: number[]): string {
  if (values.length === 0) return '-'

  const counts = new Map<number, number>()
  let maxCount = 0

  for (const val of values) {
    const count = (counts.get(val) ?? 0) + 1
    counts.set(val, count)
    if (count > maxCount) {
      maxCount = count
    }
  }

  // Ha minden szám csak egyszer szerepel, nincs módusz
  if (maxCount <= 1) return 'Nincs módusz'

  const modes = Array.from(counts.entries())
    .filter(([, count]) => count === maxCount)
    .map(([val]) => val)
    .sort((a, b) => a - b)

  return `${modes.join(', ')} (${maxCount}x)`
}

export function calculateAverage(values: number[], decimals = 2): string {
  if (values.length === 0) return '0'
  const sum = values.reduce((acc, val) => acc + val, 0)
  return (sum / values.length).toFixed(decimals)
}

export function calculateMedian(values: number[], decimals = 2): string {
  if (values.length === 0) return '0'

  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)

  const median =
    sorted.length % 2 !== 0
      ? sorted[mid]
      : (sorted[mid - 1] + sorted[mid]) / 2

  return median.toFixed(decimals)
}