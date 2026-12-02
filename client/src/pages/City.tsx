import { useEffect, useState, type FormEvent } from 'react'
import { UNIT_LABELS } from '../config'
import { useUnits } from '../context/UnitsContext'
import { Pagination } from '../components/Pagination'
import { WeatherStats } from '../components/WeatherStats'
import { convertTemp, convertPrecipitation } from '../utils/math'

interface CityOption {
  id: string | number
  name: string
}

interface ApiWeatherRecord {
  date: string
  min_temp: number
  max_temp: number
  precipitation: number
}

interface WeatherRecord extends ApiWeatherRecord {
  avg_temp: number
}


export function City() {
  const apiUrl = import.meta.env.VITE_API_URL;

  const { units } = useUnits()

  const [cities, setCities] = useState<CityOption[]>([])
  const [isLoadingCities, setIsLoadingCities] = useState(true)
  const [citiesError, setCitiesError] = useState<string | null>(null)

  const [selectedCity, setSelectedCity] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const [results, setResults] = useState<WeatherRecord[] | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(50)

  useEffect(() => {
    const fetchCities = async () => {
      try {
        setIsLoadingCities(true)
        const response = await fetch(`${apiUrl}/location/get-cities`)
        if (!response.ok) {
          throw new Error('Hiba történt a városok betöltésekor.')
        }
        const data = await response.json()
        setCities(data)
      } catch (err) {
        setCitiesError(err instanceof Error ? err.message : 'Ismeretlen hiba')
      } finally {
        setIsLoadingCities(false)
      }
    }

    fetchCities()
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    try {
      setIsSubmitting(true)
      setSubmitError(null)
      setResults(null)

      const params = new URLSearchParams()
      if (selectedCity) params.append('cityId', selectedCity)
      if (dateFrom) params.append('dateFrom', dateFrom.replaceAll('-', ''))
      if (dateTo) params.append('dateTo', dateTo.replaceAll('-', ''))

      const response = await fetch(
        `${apiUrl}/weather/city?${params.toString()}`,
      )

      if (!response.ok) {
        let errorMessage = 'Hiba történt az adatok lekérésekor.'
        try {
          const errorData = await response.json()
          if (errorData?.error) {
            errorMessage = errorData.error
          }
        } catch {
          
        }
        throw new Error(errorMessage)
      }

      const rawData: ApiWeatherRecord[] = await response.json()

      const enrichedData: WeatherRecord[] = rawData.map((row) => ({
        ...row,
        avg_temp: Number(((row.min_temp + row.max_temp) / 2).toFixed(2)),
      }))

      setResults(enrichedData)
      setCurrentPage(1)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Ismeretlen hiba')
    } finally {
      setIsSubmitting(false)
    }
  }

  const displayResults = results
  ? results.map((row) => ({
      ...row,
      min_temp: convertTemp(row.min_temp, units),
      max_temp: convertTemp(row.max_temp, units),
      avg_temp: convertTemp(row.avg_temp, units),
      precipitation: convertPrecipitation(row.precipitation, units),
    }))
  : null

  const startIndex = (currentPage - 1) * pageSize
  const paginatedResults = displayResults
    ? displayResults.slice(startIndex, startIndex + pageSize)
    : []

  const { temp: tempUnit, precipitation: precipitationUnit } = UNIT_LABELS[units]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Adatok város alapján</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div>
            <label
              htmlFor="city-select"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Város
            </label>
            <select
              id="city-select"
              name="cityId"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              disabled={isLoadingCities || !!citiesError}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100"
            >
              <option value="">
                {isLoadingCities ? 'Betöltés...' : 'Válassz várost...'}
              </option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name}
                </option>
              ))}
            </select>
            {citiesError && (
              <p className="text-xs text-red-600 mt-1">{citiesError}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="date-from"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Dátum (-tól)
            </label>
            <input
              type="date"
              id="date-from"
              name="dateFrom"
              value={dateFrom}
              max={dateTo || undefined}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="date-to"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Dátum (-ig)
            </label>
            <input
              type="date"
              id="date-to"
              name="dateTo"
              value={dateTo}
              min={dateFrom || undefined}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? 'Keresés...' : 'Küldés'}
            </button>
          </div>
        </div>
      </form>

      {submitError && (
        <div className="p-4 mb-6 text-sm text-red-700 bg-red-50 rounded-lg border border-red-200">
          {submitError}
        </div>
      )}

      {results !== null && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {results.length === 0 ? (
            <div className="p-6 text-center text-sm text-gray-500">
              Nincs találat a megadott szűrőfeltételekre.
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-gray-700">
                        Dátum
                      </th>
                      <th className="px-6 py-3 text-right font-semibold text-gray-700">
                        Min. hőmérséklet ({tempUnit})
                      </th>
                      <th className="px-6 py-3 text-right font-semibold text-gray-700">
                        Max. hőmérséklet ({tempUnit})
                      </th>
                      <th className="px-6 py-3 text-right font-semibold text-gray-700">
                        Átlaghőmérséklet ({tempUnit})
                      </th>
                      <th className="px-6 py-3 text-right font-semibold text-gray-700">
                        Csapadék ({precipitationUnit})
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {paginatedResults.map((row) => (
                      <tr key={row.date} className="hover:bg-gray-50">
                        <td className="px-6 py-3 whitespace-nowrap font-medium text-gray-900">
                          {row.date}
                        </td>
                        <td className="px-6 py-3 whitespace-nowrap text-right text-blue-600">
                          {row.min_temp} {tempUnit}
                        </td>
                        <td className="px-6 py-3 whitespace-nowrap text-right text-red-600">
                          {row.max_temp} {tempUnit}
                        </td>
                        <td className="px-6 py-3 whitespace-nowrap text-right font-medium text-gray-900">
                          {row.avg_temp} {tempUnit}
                        </td>
                        <td className="px-6 py-3 whitespace-nowrap text-right text-gray-700">
                          {row.precipitation} {precipitationUnit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Pagination
                currentPage={currentPage}
                totalItems={results.length}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
              />

              {displayResults && displayResults.length > 0 && <WeatherStats records={displayResults} units={units} />}
            </>
          )}
        </div>
      )}
    </div>
  )
}
