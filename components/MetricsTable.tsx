'use client'

import { useMemo, useCallback } from 'react'
import { KPISummary } from '@/lib/db.types'
import { aggregateTableData, AggregatedTableRow } from '@/lib/utils/table.utils'
import { formatCurrency, formatPercent, formatNumber } from '@/lib/utils/format.utils'
import TableRow from './TableRow'
import SkeletonTable from './SkeletonTable'
import EmptyState from './EmptyState'

interface MetricsTableProps {
  data: KPISummary[]
  onRowClick?: (campaignId: string, subId: string | null) => void
  loading?: boolean
}

interface ColumnDef {
  key: keyof AggregatedTableRow | 'epc' | 'roi' | 'conversion_rate'
  label: string
  align?: 'right' | 'left'
}

const COLUMNS: ColumnDef[] = [
  { key: 'campaign_name', label: 'Campaign' },
  { key: 'source', label: 'Source' },
  { key: 'sub_id', label: 'Sub-ID' },
  { key: 'clicks', label: 'Clicks', align: 'right' },
  { key: 'conversions', label: 'Conv', align: 'right' },
  { key: 'revenue', label: 'Revenue', align: 'right' },
  { key: 'cost', label: 'Cost', align: 'right' },
  { key: 'epc', label: 'EPC', align: 'right' },
  { key: 'roi', label: 'ROI', align: 'right' },
]

export default function MetricsTable({ data, onRowClick, loading = false }: MetricsTableProps) {
  const tableData = useMemo(() => aggregateTableData(data), [data])

  const formatValue = useCallback((key: string, value: unknown): string => {
    switch (key) {
      case 'revenue':
      case 'cost':
      case 'epc':
        return formatCurrency(value as number)
      case 'conversion_rate':
      case 'roi':
        return formatPercent(value as number)
      case 'clicks':
      case 'conversions':
      case 'leads':
        return formatNumber(value as number)
      default:
        return value?.toString() || '-'
    }
  }, [])

  if (loading) {
    return <SkeletonTable />
  }

  if (data.length === 0 || tableData.length === 0) {
    return (
      <div
        className="card"
        style={{
          overflowX: 'auto',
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
          Detailed Performance
        </h3>
        <EmptyState
          title="No Performance Data"
          description="No performance metrics available for the selected filters. Try adjusting your date range, source, or campaign filters."
        />
      </div>
    )
  }

  return (
    <div
      className="card"
      style={{
        overflowX: 'auto',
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
        Detailed Performance
      </h3>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
        <thead>
          <tr>
            {COLUMNS.map(col => (
              <th
                key={col.key}
                style={{
                  padding: '16px 20px',
                  textAlign: col.align || 'left',
                  borderBottom: '2px solid #e5e7eb',
                  fontSize: '12px',
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  letterSpacing: '0.5px',
                  background: '#fafafa',
                  position: 'sticky',
                  top: 0,
                  zIndex: 10,
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.map(row => (
            <TableRow
              key={`${row.campaign_id}-${row.sub_id}`}
              row={row}
              columns={COLUMNS}
              formatValue={formatValue}
              onRowClick={onRowClick}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
