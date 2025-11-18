'use client'

import { useMemo } from 'react'
import { KPISummary } from '@/lib/db.types'
import { aggregateKPIData } from '@/lib/utils/metrics.utils'
import { formatCurrency, formatPercent, formatNumber } from '@/lib/utils/format.utils'
import KPICard from './KPICard'
import SkeletonCard from './SkeletonCard'
import EmptyState from './EmptyState'

interface KPICardsProps {
  data: KPISummary[]
  loading?: boolean
}

const CARD_CONFIG = [
  { label: 'Revenue', key: 'revenue', formatter: formatCurrency, color: '#10b981' },
  { label: 'Clicks', key: 'clicks', formatter: formatNumber, color: '#3b82f6' },
  { label: 'Conversions', key: 'conversions', formatter: formatNumber, color: '#8b5cf6' },
  { label: 'Leads', key: 'leads', formatter: formatNumber, color: '#f59e0b' },
  { label: 'CTR', key: 'ctr', formatter: formatPercent, color: '#ec4899' },
  { label: 'EPC', key: 'epc', formatter: formatCurrency, color: '#06b6d4' },
  {
    label: 'ROI',
    key: 'roi',
    formatter: formatPercent,
    color: (roi: number) => (roi >= 0 ? '#10b981' : '#ef4444'),
  },
  { label: 'Cost', key: 'cost', formatter: formatCurrency, color: '#6b7280' },
] as const

export default function KPICards({ data, loading = false }: KPICardsProps) {
  // Memoize expensive aggregation calculation
  const metrics = useMemo(() => aggregateKPIData(data), [data])

  // Memoize card rendering to avoid recalculation
  const cards = useMemo(
    () =>
      CARD_CONFIG.map(config => {
        const value = metrics[config.key as keyof typeof metrics]
        const color =
          typeof config.color === 'function' ? config.color(value as number) : config.color
        const formattedValue = config.formatter(value as number)

        return {
          label: config.label,
          value: formattedValue,
          color,
        }
      }),
    [metrics]
  )

  if (loading) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        {CARD_CONFIG.map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div style={{ marginBottom: '20px' }}>
        <EmptyState
          title="No Data Available"
          description="There are no metrics available for the selected date range and filters. Try adjusting your filters or selecting a different date range."
        />
      </div>
    )
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '32px',
      }}
    >
      {cards.map(card => (
        <KPICard key={card.label} label={card.label} value={card.value} color={card.color} />
      ))}
    </div>
  )
}
