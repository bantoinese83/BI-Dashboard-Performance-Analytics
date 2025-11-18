'use client'

import { createContext, useContext, useState, useMemo, useCallback, ReactNode } from 'react'
import { DateRange, Filters } from '@/lib/services/api.service'
import { getDefaultDateRange } from '@/lib/utils/date.utils'

interface DashboardContextValue {
  dateRange: DateRange
  filters: Filters
  setDateRange: (range: DateRange) => void
  setFilters: (filters: Filters | ((prev: Filters) => Filters)) => void
  resetFilters: () => void
}

const DashboardContext = createContext<DashboardContextValue | undefined>(undefined)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [dateRange, setDateRange] = useState<DateRange>(getDefaultDateRange())
  const [filters, setFilters] = useState<Filters>({
    source: null,
    campaignId: null,
  })

  // Memoize reset function to prevent unnecessary re-renders
  const resetFilters = useCallback(() => {
    setFilters({ source: null, campaignId: null })
  }, [])

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo<DashboardContextValue>(
    () => ({
      dateRange,
      filters,
      setDateRange,
      setFilters,
      resetFilters,
    }),
    [dateRange, filters, resetFilters]
  )

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider')
  }
  return context
}
