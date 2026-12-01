import { createContext, useContext, useState, type ReactNode } from 'react'
import type { UnitSystem } from '../config'

interface UnitsContextType {
  units: UnitSystem
  setUnits: (units: UnitSystem) => void
}

const UnitsContext = createContext<UnitsContextType | undefined>(undefined)

export function UnitsProvider({ children }: { children: ReactNode }) {
  const [units, setUnits] = useState<UnitSystem>('si')

  return (
    <UnitsContext.Provider value={{ units, setUnits }}>
      {children}
    </UnitsContext.Provider>
  )
}

export function useUnits() {
  const context = useContext(UnitsContext)
  if (!context) {
    throw new Error('useUnits must be used within a UnitsProvider')
  }
  return context
}
