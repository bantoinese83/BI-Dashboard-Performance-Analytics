'use client'

import { AggregatedTableRow } from '@/lib/utils/table.utils'

interface ColumnDef {
  key: keyof AggregatedTableRow | 'epc' | 'roi' | 'conversion_rate'
  label: string
  align?: 'right' | 'left'
}

interface TableRowProps {
  row: AggregatedTableRow
  columns: ColumnDef[]
  formatValue: (key: string, value: unknown) => string
  onRowClick?: (campaignId: string, subId: string | null) => void
}

export default function TableRow({ row, columns, formatValue, onRowClick }: TableRowProps) {
  const handleClick = () => {
    onRowClick?.(row.campaign_id, row.sub_id)
  }

  return (
    <tr
      onClick={handleClick}
      style={{
        cursor: onRowClick ? 'pointer' : 'default',
        borderBottom: '1px solid #f3f4f6',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        background: 'transparent',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = onRowClick ? '#f9fafb' : '#fafafa'
        e.currentTarget.style.transform = onRowClick ? 'scale(1.01)' : 'none'
        e.currentTarget.style.boxShadow = onRowClick ? '0 2px 8px rgba(0, 0, 0, 0.04)' : 'none'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'transparent'
        e.currentTarget.style.transform = 'none'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {columns.map(col => (
        <td
          key={col.key}
          style={{
            padding: '16px 20px',
            textAlign: col.align || 'left',
            fontSize: '14px',
            color: '#374151',
            fontWeight: col.align === 'right' ? 600 : 400,
            transition: 'color 0.2s ease',
          }}
        >
          {formatValue(
            col.key,
            row[col.key as keyof AggregatedTableRow] ||
              (row[col.key as 'epc' | 'roi' | 'conversion_rate'] as unknown)
          )}
        </td>
      ))}
    </tr>
  )
}
