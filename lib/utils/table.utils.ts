import { KPISummary } from '@/lib/db.types'

export interface AggregatedTableRow extends KPISummary {
  conversion_rate: number
  epc: number
  roi: number
}

/**
 * Optimized table aggregation using Map
 * Single pass with direct numeric operations (no string conversions)
 */
export function aggregateTableData(data: KPISummary[]): AggregatedTableRow[] {
  if (data.length === 0) return []

  const aggregatedMap = new Map<string, {
    campaign_id: string
    campaign_name: string
    source: string
    sub_id: string | null
    clicks: number
    conversions: number
    revenue: number
    cost: number
    leads: number
  }>()

  // Single pass aggregation with direct numeric operations
  for (const row of data) {
    const key = `${row.campaign_id}-${row.sub_id || 'none'}`
    let item = aggregatedMap.get(key)

    if (!item) {
      // Convert to numbers once at initialization
      const revenue = typeof row.revenue === 'number' ? row.revenue : parseFloat(String(row.revenue)) || 0
      const cost = typeof row.cost === 'number' ? row.cost : parseFloat(String(row.cost)) || 0

      item = {
        campaign_id: row.campaign_id,
        campaign_name: row.campaign_name,
        source: row.source,
        sub_id: row.sub_id,
        clicks: row.clicks || 0,
        conversions: row.conversions || 0,
        revenue,
        cost,
        leads: row.leads || 0,
      }
      aggregatedMap.set(key, item)
    } else {
      // Direct numeric addition (no string conversions)
      const revenue = typeof row.revenue === 'number' ? row.revenue : parseFloat(String(row.revenue)) || 0
      const cost = typeof row.cost === 'number' ? row.cost : parseFloat(String(row.cost)) || 0

      item.clicks += row.clicks || 0
      item.conversions += row.conversions || 0
      item.revenue += revenue
      item.cost += cost
      item.leads += row.leads || 0
    }
  }

  // Calculate derived metrics and sort in single pass
  return Array.from(aggregatedMap.values())
    .map(item => {
      const conversionRate = item.clicks > 0 ? (item.conversions / item.clicks) * 100 : 0
      const epc = item.clicks > 0 ? item.revenue / item.clicks : 0
      const roi = item.cost > 0 ? ((item.revenue - item.cost) / item.cost) * 100 : 0

      return {
        ...item,
        date: '', // Not needed for table
        hour: null,
        created_at: '',
        conversion_rate: conversionRate,
        epc,
        roi,
      } as AggregatedTableRow
    })
    .sort((a, b) => b.revenue - a.revenue) // Numeric sort (faster than string comparison)
}
