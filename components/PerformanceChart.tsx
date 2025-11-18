'use client'

import { useMemo } from 'react'
import { ResponsiveBar } from '@nivo/bar'
import { KPISummary } from '@/lib/db.types'
import { groupByPerformance } from '@/lib/utils/chart.utils'
import { formatCurrency } from '@/lib/utils/format.utils'
import SkeletonChart from './SkeletonChart'
import EmptyState from './EmptyState'

interface PerformanceChartProps {
  data: KPISummary[]
  groupBy: 'campaign' | 'source'
  loading?: boolean
}

export default function PerformanceChart({ data, groupBy, loading = false }: PerformanceChartProps) {
  const chartData = useMemo(() => groupByPerformance(data, groupBy), [data, groupBy])

  const barData = useMemo(
    () =>
      chartData.map(item => ({
        name: item.name,
        Clicks: item.clicks,
        Conversions: item.conversions,
        EPC: item.epc,
      })),
    [chartData]
  )

  const keys = useMemo(() => ['Clicks', 'Conversions', 'EPC'], [])
  const colors = useMemo(() => ({ Clicks: '#3b82f6', Conversions: '#8b5cf6', EPC: '#10b981' }), [])

  if (loading) {
    return <SkeletonChart />
  }

  if (data.length === 0 || chartData.length === 0) {
    return (
      <div
        className="card"
        style={{
        }}
      >
        <h3
          style={{
            marginBottom: '20px',
            fontSize: '20px',
            fontWeight: 700,
            color: '#1a1a1a',
          }}
        >
          Performance by {groupBy === 'campaign' ? 'Campaign' : 'Source'}
        </h3>
        <EmptyState
          title={`No ${groupBy === 'campaign' ? 'Campaign' : 'Source'} Data`}
          description={`No performance data available for the selected ${groupBy}. Try adjusting your filters or date range.`}
        />
      </div>
    )
  }

  return (
    <div
      className="card"
      style={{
      }}
    >
      <h3
        style={{
          marginBottom: '24px',
          fontSize: '20px',
          fontWeight: 700,
          color: '#1a1a1a',
        }}
      >
        Performance by {groupBy === 'campaign' ? 'Campaign' : 'Source'}
      </h3>
      <div style={{ height: '300px' }}>
        <ResponsiveBar
          data={barData}
          keys={keys}
          indexBy="name"
          margin={{ top: 20, right: 80, bottom: 180, left: 80 }}
          padding={0.4}
          valueScale={{ type: 'linear' }}
          indexScale={{ type: 'band', round: true }}
          colors={({ id }) => colors[id as keyof typeof colors] || '#6b7280'}
          axisTop={null}
          axisRight={null}
          axisBottom={{
            tickSize: 5,
            tickPadding: 12,
            tickRotation: -60,
            legend: groupBy === 'campaign' ? 'Campaign' : 'Source',
            legendPosition: 'middle',
            legendOffset: 90,
            format: (value) => {
              // Smart truncation: try to break at word boundaries
              const str = String(value)
              const maxLength = groupBy === 'campaign' ? 20 : 15
              if (str.length <= maxLength) return str
              
              // Try to find a good break point (space, dash, etc.)
              const breakChars = [' - ', ' ', '-']
              for (const breakChar of breakChars) {
                const index = str.lastIndexOf(breakChar, maxLength - 3)
                if (index > maxLength / 2) {
                  return str.substring(0, index) + '...'
                }
              }
              
              // Fallback to simple truncation
              return str.substring(0, maxLength - 3) + '...'
            },
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            legend: 'Value',
            legendPosition: 'middle',
            legendOffset: -70,
          }}
          labelSkipWidth={12}
          labelSkipHeight={12}
          // Hide bar labels to prevent overlap with x-axis labels
          enableLabel={false}
          legends={[
            {
              dataFrom: 'keys',
              anchor: 'bottom-right',
              direction: 'column',
              justify: false,
              translateX: 100,
              translateY: 0,
              itemsSpacing: 2,
              itemWidth: 80,
              itemHeight: 20,
              itemDirection: 'left-to-right',
              itemOpacity: 0.85,
              symbolSize: 12,
              effects: [
                {
                  on: 'hover',
                  style: {
                    itemOpacity: 1,
                  },
                },
              ],
            },
          ]}
          tooltip={({ id, value, indexValue }) => {
            const isCurrency = id === 'EPC'
            return (
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  padding: '12px 16px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: '6px', color: '#1a1a1a' }}>
                  {indexValue}
                </div>
                <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>
                  {id}
                </div>
                <div
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: colors[id as keyof typeof colors] || '#6b7280',
                  }}
                >
                  {isCurrency
                    ? formatCurrency(value as number)
                    : (value as number).toLocaleString()}
                </div>
              </div>
            )
          }}
          theme={{
            background: 'transparent',
            text: {
              fill: '#6b7280',
              fontSize: 12,
            },
            axis: {
              domain: {
                line: {
                  stroke: '#e5e7eb',
                  strokeWidth: 1,
                },
              },
              ticks: {
                line: {
                  stroke: '#e5e7eb',
                  strokeWidth: 1,
                },
                text: {
                  fill: '#6b7280',
                  fontSize: 11,
                },
              },
              legend: {
                text: {
                  fill: '#374151',
                  fontSize: 12,
                  fontWeight: 600,
                },
              },
            },
            grid: {
              line: {
                stroke: '#f3f4f6',
                strokeWidth: 1,
                strokeDasharray: '3 3',
              },
            },
          }}
        />
      </div>
    </div>
  )
}
