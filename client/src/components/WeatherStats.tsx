import { calculateMedian, calculateMode } from '../utils/math'
import { UNIT_LABELS, type UnitSystem  } from '../config'

export interface WeatherStatRecord {
  min_temp: number
  max_temp: number
  avg_temp: number
  precipitation: number
}

interface WeatherStatsProps {
  records: WeatherStatRecord[]
  units: UnitSystem
}

export function WeatherStats({ records, units }: WeatherStatsProps) {
  const count = records.length
  if (count === 0) return null

  const minTemps = records.map((r) => r.min_temp)
  const maxTemps = records.map((r) => r.max_temp)
  const avgTemps = records.map((r) => r.avg_temp)
  const precipitations = records.map((r) => r.precipitation)

  const medianMin = calculateMedian(minTemps)
  const medianMax = calculateMedian(maxTemps)
  const medianAvg = calculateMedian(avgTemps)
  const medianPrecipitation = calculateMedian(precipitations)

  const modeMin = calculateMode(minTemps)
  const modeMax = calculateMode(maxTemps)
  const modeAvg = calculateMode(avgTemps)
  const modePrecipitation = calculateMode(precipitations)

  const { temp: tempUnit, precipitation: precipitationUnit } = UNIT_LABELS[units]

  return (
    <div className="mt-6 bg-white p-4 sm:p-5 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-base font-semibold text-gray-800 mb-3">
        Időszak statisztikái ({count.toLocaleString('hu-HU')} nap alapján)
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-lg bg-blue-50 border border-blue-100">
          <span className="block text-[11px] leading-tight font-medium text-blue-600 uppercase">
            Min. hőmérséklet medián
          </span>
          <strong className="block text-lg font-bold text-blue-700 mt-1">
            {medianMin} {tempUnit}
          </strong>
          <span className="block text-[11px] text-blue-600 mt-1">
            Módusz: <strong>{modeMin} ({tempUnit})</strong>
          </span>
        </div>

        <div className="p-3 rounded-lg bg-red-50 border border-red-100">
          <span className="block text-[11px] leading-tight font-medium text-red-600 uppercase">
            Max. hőmérséklet medián
          </span>
          <strong className="block text-lg font-bold text-red-700 mt-1">
            {medianMax} {tempUnit}
          </strong>
          <span className="block text-[11px] text-red-600 mt-1">
            Módusz: <strong>{modeMax} ({tempUnit})</strong>
          </span>
        </div>

        <div className="p-3 rounded-lg bg-amber-50 border border-amber-100">
          <span className="block text-[11px] leading-tight font-medium text-amber-600 uppercase">
            Átlag hőmérséklet medián
          </span>
          <strong className="block text-lg font-bold text-amber-700 mt-1">
            {medianAvg} {tempUnit}
          </strong>
          <span className="block text-[11px] text-amber-600 mt-1">
            Módusz: <strong>{modeAvg} ({tempUnit})</strong>
          </span>
        </div>

        <div className="p-3 rounded-lg bg-teal-50 border border-teal-100">
          <span className="block text-[11px] leading-tight font-medium text-teal-600 uppercase">
            Csapadék medián
          </span>
          <strong className="block text-lg font-bold text-teal-700 mt-1">
            {medianPrecipitation} {precipitationUnit}
          </strong>
          <span className="block text-[11px] text-teal-600 mt-1">
            Módusz: <strong>{modePrecipitation} ({precipitationUnit})</strong>
          </span>
        </div>
      </div>
    </div>
  )
}
