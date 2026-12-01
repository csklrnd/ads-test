export type UnitSystem = 'si' | 'imperial'

export const UNIT_LABELS: Record<UnitSystem, { temp: string; precipitation: string }> = {
  si: {
    temp: '°C',
    precipitation: 'mm',
  },
  imperial: {
    temp: '°F',
    precipitation: 'inch',
  },
}