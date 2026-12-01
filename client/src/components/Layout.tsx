import { Link, Outlet, useRouterState } from '@tanstack/react-router'
import { type UnitSystem } from '../config'
import { UnitsProvider, useUnits } from '../context/UnitsContext'

const WEATHER_ROUTES = ['/city', '/region']

function LayoutContent() {
  const { units, setUnits } = useUnits()
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  const showUnitSelector = WEATHER_ROUTES.includes(pathname)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-white shadow-sm border-b px-6 py-4 flex items-center gap-6">
        <Link
          to="/greeter"
          className="text-gray-600 hover:text-gray-900 pb-1"
          activeProps={{
            className: 'font-semibold text-blue-600 border-b-2 border-blue-600',
          }}
        >
          Üdvözlés
        </Link>
        <Link
          to="/city"
          className="text-gray-600 hover:text-gray-900 pb-1"
          activeProps={{
            className: 'font-semibold text-blue-600 border-b-2 border-blue-600',
          }}
        >
          Adatok város alapján
        </Link>
        <Link
          to="/region"
          className="text-gray-600 hover:text-gray-900 pb-1"
          activeProps={{
            className: 'font-semibold text-blue-600 border-b-2 border-blue-600',
          }}
        >
          Adatok régió alapján
        </Link>

        {showUnitSelector && (
          <div className="ml-auto flex items-center gap-2 text-sm">
            <label
              htmlFor="layout-units-select"
              className="text-gray-600 font-medium hidden sm:inline"
            >
              Mértékegység:
            </label>
            <select
              id="layout-units-select"
              value={units}
              onChange={(e) => setUnits(e.target.value as UnitSystem)}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="si">SI (°C, mm)</option>
              <option value="imperial">Angolszász (°F, inch)</option>
            </select>
          </div>
        )}
      </nav>

      <main className="max-w-5xl mx-auto mt-6">
        <Outlet />
      </main>
    </div>
  )
}

export function Layout() {
  return (
    <UnitsProvider>
      <LayoutContent />
    </UnitsProvider>
  )
}
