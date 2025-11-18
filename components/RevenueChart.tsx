'use client'

import { useMemo } from 'react'
import { ResponsiveLine } from '@nivo/line'
import { KPISummary } from '@/lib/db.types'
import { aggregateDailyData } from '@/lib/utils/chart.utils'
import { formatCurrency } from '@/lib/utils/format.utils'
import SkeletonChart from './SkeletonChart'
import EmptyState from './EmptyState'

interface RevenueChartProps {
  data: KPISummary[]
  loading?: boolean
}

export default function RevenueChart({ data, loading = false }: RevenueChartProps) {
  const chartData = useMemo(() => aggregateDailyData(data), [data])

  const lineData = useMemo(
    () => [
      {
        id: 'Revenue',
        color: '#10b981',
        data: chartData.map(d => ({
          x: d.date,
          y: d.revenue,
        })),
      },
      {
        id: 'Cost',
        color: '#ef4444',
        data: chartData.map(d => ({
          x: d.date,
          y: d.cost,
        })),
      },
    ],
    [chartData]
  )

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
          Revenue & Cost Over Time
        </h3>
        <EmptyState
          title="No Revenue Data"
          description="No revenue or cost data available for the selected period. Try adjusting your date range or filters."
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
        Revenue & Cost Over Time
      </h3>
      <div style={{ height: '300px' }}>
        <ResponsiveLine
          data={lineData}
          margin={{ top: 20, right: 80, bottom: 140, left: 80 }}
          xScale={{ type: 'point' }}
          yScale={{
            type: 'linear',
            min: 'auto',
            max: 'auto',
            stacked: false,
          }}
          curve="monotoneX"
          axisTop={null}
          axisRight={null}
          axisBottom={{
            tickSize: 5,
            tickPadding: 12,
            tickRotation: -45,
            legend: 'Date',
            legendOffset: 80,
            legendPosition: 'middle',
            // Show fewer labels to prevent overlapping - more aggressive filtering
            tickValues: (() => {
              if (chartData.length > 25) {
                // Show every 7th date for very long ranges
                return chartData.filter((_, i) => i % 7 === 0).map(d => d.date)
              } else if (chartData.length > 20) {
                // Show every 5th date
                return chartData.filter((_, i) => i % 5 === 0).map(d => d.date)
              } else if (chartData.length > 15) {
                // Show every 4th date
                return chartData.filter((_, i) => i % 4 === 0).map(d => d.date)
              } else if (chartData.length > 10) {
                // Show every 3rd date
                return chartData.filter((_, i) => i % 3 === 0).map(d => d.date)
              } else if (chartData.length > 7) {
                // Show every 2nd date
                return chartData.filter((_, i) => i % 2 === 0).map(d => d.date)
              }
              return undefined
            })(),
            format: (value) => {
              // Format dates more compactly - just show day number
              const dateStr = String(value)
              if (dateStr.includes(' ')) {
                const parts = dateStr.split(' ')
                return parts.length >= 2 ? parts[1] : dateStr
              }
              return dateStr
            },
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            tickRotation: 0,
            format: value => formatCurrency(value),
            legend: 'Amount',
            legendOffset: -60,
            legendPosition: 'middle',
          }}
          pointSize={8}
          pointColor={{ theme: 'background' }}
          pointBorderWidth={3}
          pointBorderColor={{ from: 'serieColor' }}
          pointLabelYOffset={-12}
          enableArea={false}
          useMesh={true}
          legends={[
            {
              anchor: 'bottom-right',
              direction: 'column',
              justify: false,
              translateX: 100,
              translateY: 0,
              itemsSpacing: 0,
              itemDirection: 'left-to-right',
              itemWidth: 80,
              itemHeight: 20,
              itemOpacity: 0.85,
              symbolSize: 12,
              symbolShape: 'circle',
              symbolBorderColor: 'rgba(255, 255, 255, 0.5)',
              effects: [
                {
                  on: 'hover',
                  style: {
                    itemBackground: 'rgba(255, 255, 255, 0.1)',
                    itemOpacity: 1,
                  },
                },
              ],
            },
          ]}
          tooltip={({ point }) => {
            const value = point.data.y as number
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
                  {point.seriesId}
                </div>
                <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '4px' }}>
                  {point.data.x}
                </div>
                <div
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: point.seriesColor,
                  }}
                >
                  {formatCurrency(value)}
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
            crosshair: {
              line: {
                stroke: '#d1d5db',
                strokeWidth: 1,
              },
            },
          }}
        />
      </div>
    </div>
  )
}
