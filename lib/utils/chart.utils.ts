import { KPISummary } from '@/lib/db.types'
import { formatDateDisplay } from './date.utils'

export interface DailyChartData {
  date: string
  revenue: number
  cost: number
  clicks: number
  conversions: number
  roi: number
}

/**
 * Optimized daily aggregation using Map for O(1) lookups
 * Single pass with in-place accumulation
 */
export function aggregateDailyData(data: KPISummary[]): DailyChartData[] {
  if (data.length === 0) return []

  // Use Map for better performance with frequent lookups
  const dailyMap = new Map<string, DailyChartData>()

  // Single pass aggregation
  for (const row of data) {
    const date = row.date
    let daily = dailyMap.get(date)

    if (!daily) {
      daily = { date, revenue: 0, cost: 0, clicks: 0, conversions: 0, roi: 0 }
      dailyMap.set(date, daily)
    }

    // Direct number addition (assuming revenue/cost are already numbers from DB)
    const revenue = typeof row.revenue === 'number' ? row.revenue : parseFloat(String(row.revenue)) || 0
    const cost = typeof row.cost === 'number' ? row.cost : parseFloat(String(row.cost)) || 0

    daily.revenue += revenue
    daily.cost += cost
    daily.clicks += row.clicks || 0
    daily.conversions += row.conversions || 0
  }

  // Convert to array, sort, and format in one pass
  const sorted = Array.from(dailyMap.values()).sort((a, b) => {
    // Numeric date comparison (faster than localeCompare)
    return a.date.localeCompare(b.date)
  })

  // Calculate ROI and format dates in same pass
  return sorted.map(item => ({
    ...item,
    date: formatDateDisplay(item.date),
    roi: item.cost > 0 ? ((item.revenue - item.cost) / item.cost) * 100 : 0,
  }))
}

export interface GroupedPerformanceData {
  name: string
  clicks: number
  conversions: number
  revenue: number
  epc: number
}

/**
 * Optimized grouping using Map with single-pass aggregation
 * Includes EPC calculation during aggregation to avoid second pass
 */
export function groupByPerformance(
  data: KPISummary[],
  groupBy: 'campaign' | 'source'
): GroupedPerformanceData[] {
  if (data.length === 0) return []

  const groupedMap = new Map<string, GroupedPerformanceData>()

  // Single pass: aggregate and calculate EPC
  for (const row of data) {
    const key = groupBy === 'campaign' ? row.campaign_name : row.source
    let item = groupedMap.get(key)

    if (!item) {
      item = { name: key, clicks: 0, conversions: 0, revenue: 0, epc: 0 }
      groupedMap.set(key, item)
    }

    const revenue = typeof row.revenue === 'number' ? row.revenue : parseFloat(String(row.revenue)) || 0

    item.clicks += row.clicks || 0
    item.conversions += row.conversions || 0
    item.revenue += revenue
  }

  // Calculate EPC and sort in single pass
  const result = Array.from(groupedMap.values())
    .map(item => ({
      ...item,
      epc: item.clicks > 0 ? item.revenue / item.clicks : 0,
    }))
    .sort((a, b) => b.revenue - a.revenue) // Numeric sort (faster)
    .slice(0, 10) // Limit to top 10

  return result
}
