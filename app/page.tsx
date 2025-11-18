'use client'

import { useCallback } from 'react'
import { DashboardProvider, useDashboard } from '@/lib/contexts/DashboardContext'
import { useKPIs } from '@/lib/hooks/useKPIs'
import DashboardHeader from '@/components/DashboardHeader'
import KPICards from '@/components/KPICards'
import RevenueChart from '@/components/RevenueChart'
import PerformanceChart from '@/components/PerformanceChart'
import MetricsTable from '@/components/MetricsTable'

function DashboardContent() {
  const { dateRange, filters, setFilters } = useDashboard()
  const { data: kpiData, loading } = useKPIs(dateRange, filters)

  // Memoize callback to prevent unnecessary re-renders
  const handleTableRowClick = useCallback(
    (campaignId: string, subId: string | null) => {
      setFilters(prev => ({ ...prev, campaignId }))
    },
    [setFilters]
  )

  return (
    <div className="container">
      <header
        style={{
          marginBottom: '48px',
          textAlign: 'center',
          paddingBottom: '32px',
          borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
        }}
      >
        <h1
          style={{
            fontSize: '48px',
            fontWeight: 800,
            marginBottom: '12px',
            color: '#1a1a1a',
            letterSpacing: '-0.02em',
            lineHeight: '1.1',
          }}
        >
          Performance Dashboard
        </h1>
        <p
          style={{
            color: '#6b7280',
            fontSize: '18px',
            fontWeight: 500,
            margin: 0,
          }}
        >
          Real-time metrics and analytics
        </p>
      </header>

      <DashboardHeader />

      <KPICards data={kpiData} loading={loading} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
          marginBottom: '32px',
        }}
      >
        <RevenueChart data={kpiData} loading={loading} />
        <PerformanceChart data={kpiData} groupBy="source" loading={loading} />
      </div>

      <div style={{ marginBottom: '32px' }}>
        <PerformanceChart data={kpiData} groupBy="campaign" loading={loading} />
      </div>

      <MetricsTable data={kpiData} onRowClick={handleTableRowClick} loading={loading} />
    </div>
  )
}

export default function Dashboard() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  )
}
