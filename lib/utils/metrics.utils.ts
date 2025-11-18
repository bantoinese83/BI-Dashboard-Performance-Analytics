import { KPISummary } from '@/lib/db.types'

export interface AggregatedMetrics {
  revenue: number
  clicks: number
  conversions: number
  cost: number
  leads: number
  conversionRate: number
  epc: number
  roi: number
  ctr: number
}

/**
 * Optimized KPI aggregation with single pass
 * Direct numeric operations, no string conversions
 */
export function aggregateKPIData(data: KPISummary[]): AggregatedMetrics {
  if (data.length === 0) {
    return {
      revenue: 0,
      clicks: 0,
      conversions: 0,
      cost: 0,
      leads: 0,
      conversionRate: 0,
      epc: 0,
      roi: 0,
      ctr: 0,
    }
  }

  // Single pass accumulation with direct numeric operations
  let revenue = 0
  let clicks = 0
  let conversions = 0
  let cost = 0
  let leads = 0

  for (const row of data) {
    // Convert once, use number type
    const rowRevenue = typeof row.revenue === 'number' ? row.revenue : parseFloat(String(row.revenue)) || 0
    const rowCost = typeof row.cost === 'number' ? row.cost : parseFloat(String(row.cost)) || 0

    revenue += rowRevenue
    cost += rowCost
    clicks += row.clicks || 0
    conversions += row.conversions || 0
    leads += row.leads || 0
  }

  // Calculate derived metrics (avoid division by zero)
  const conversionRate = clicks > 0 ? (conversions / clicks) * 100 : 0
  const epc = clicks > 0 ? revenue / clicks : 0
  const roi = cost > 0 ? ((revenue - cost) / cost) * 100 : 0
  const ctr = clicks > 0 ? (clicks / (clicks + conversions)) * 100 : 0

  return {
    revenue,
    clicks,
    conversions,
    cost,
    leads,
    conversionRate,
    epc,
    roi,
    ctr,
  }
}
