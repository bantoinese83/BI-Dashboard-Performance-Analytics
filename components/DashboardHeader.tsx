'use client'

import { useDashboard } from '@/lib/contexts/DashboardContext'
import { useCampaigns } from '@/lib/hooks/useCampaigns'
import { useAuth } from '@/lib/hooks/useAuth'
import { useSync } from '@/lib/hooks/useSync'
import { formatDate } from '@/lib/utils/date.utils'
import FilterSelect from './FilterSelect'
import DateRangeInput from './DateRangeInput'
import SyncButton from './SyncButton'

export default function DashboardHeader() {
  const { dateRange, filters, setDateRange, setFilters } = useDashboard()
  const { sources, campaigns } = useCampaigns(filters.source)
  const { userRole } = useAuth()
  const { sync, loading: syncLoading } = useSync()

  const handleDateRangeChange = (start: Date, end: Date) => {
    setDateRange({ start, end })
  }

  const handleSourceChange = (source: string | null) => {
    setFilters(prev => ({ ...prev, source, campaignId: null }))
  }

  const handleCampaignChange = (campaignId: string | null) => {
    setFilters(prev => ({ ...prev, campaignId }))
  }

  const handleSync = async () => {
    await sync('full')
  }

  return (
    <div
      className="card"
      style={{
        marginBottom: '32px',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
        }}
      >
        <DateRangeInput
          startDate={formatDate(dateRange.start)}
          endDate={formatDate(dateRange.end)}
          onDateRangeChange={handleDateRangeChange}
        />

        <FilterSelect
          label="Source"
          value={filters.source || ''}
          options={sources}
          onChange={handleSourceChange}
          placeholder="All Sources"
        />

        <FilterSelect
          label="Campaign"
          value={filters.campaignId || ''}
          options={campaigns.map(c => ({ value: c.id, label: c.name }))}
          onChange={handleCampaignChange}
          placeholder="All Campaigns"
          minWidth="200px"
        />

        {userRole === 'admin' && <SyncButton onSync={handleSync} loading={syncLoading} />}
      </div>
    </div>
  )
}
