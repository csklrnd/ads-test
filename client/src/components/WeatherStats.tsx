import { calculateAverage, calculateMode } from '../utils/math'
import { UNIT_CONFIG, UNIT_LABELS, type UnitSystem  } from '../config'

export interface WeatherStatRecord {
  min_temp: number
  max_temp: number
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
  const precipitations = records.map((r) => r.precipitation)

  const avgMin = calculateAverage(minTemps)
  const avgMax = calculateAverage(maxTemps)
  const avgPrecipitation = calculateAverage(precipitations)

  const modeMin = calculateMode(minTemps)
  const modeMax = calculateMode(maxTemps)
  const modePrecipitation = calculateMode(precipitations)

  const { temp: tempUnit, precipitation: precipitationUnit } = UNIT_LABELS[units]

  return (
    <div className="mt-6 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Időszak statisztikái ({count.toLocaleString('hu-HU')} nap alapján)
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-blue-50 border border-blue-100">
          <span className="block text-xs font-medium text-blue-600 uppercase">
            Min. hőmérsékletek átlaga
          </span>
          <strong className="block text-2xl font-bold text-blue-700 mt-1">
            {avgMin} ({tempUnit})
          </strong>
          <span className="block text-xs text-blue-600 mt-2">
            Módusz: <strong>{modeMin} ({tempUnit})</strong>
          </span>
        </div>

        <div className="p-4 rounded-lg bg-red-50 border border-red-100">
          <span className="block text-xs font-medium text-red-600 uppercase">
            Max. hőmérsékletek átlaga
          </span>
          <strong className="block text-2xl font-bold text-red-700 mt-1">
            {avgMax} ({tempUnit})
          </strong>
          <span className="block text-xs text-red-600 mt-2">
            Módusz: <strong>{modeMax} ({tempUnit})</strong>
          </span>
        </div>

        <div className="p-4 rounded-lg bg-teal-50 border border-teal-100">
          <span className="block text-xs font-medium text-teal-600 uppercase">
            Átlagos csapadék
          </span>
          <strong className="block text-2xl font-bold text-teal-700 mt-1">
            {avgPrecipitation} ({precipitationUnit})
          </strong>
          <span className="block text-xs text-teal-600 mt-2">
            Módusz: <strong>{modePrecipitation} ({precipitationUnit})</strong>
          </span>
        </div>
      </div>
    </div>
  )
}
