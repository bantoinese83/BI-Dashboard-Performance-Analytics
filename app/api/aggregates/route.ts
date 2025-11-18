import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient()
    const searchParams = request.nextUrl.searchParams

    const startDate =
      searchParams.get('start_date') ||
      new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const endDate = searchParams.get('end_date') || new Date().toISOString().split('T')[0]
    const groupBy = searchParams.get('group_by') || 'campaign' // 'campaign', 'source', 'sub_id', 'overall'

    let query = supabase
      .from('kpi_summary')
      .select('*')
      .gte('date', startDate)
      .lte('date', endDate)
      .is('hour', null) // Only daily aggregates for summary

    const { data, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Aggregate based on groupBy
    const aggregates: Record<string, any> = {}

    data?.forEach((row: any) => {
      let key: string

      switch (groupBy) {
        case 'campaign':
          key = row.campaign_id
          break
        case 'source':
          key = row.source
          break
        case 'sub_id':
          key = row.sub_id || 'none'
          break
        default:
          key = 'overall'
      }

      if (!aggregates[key]) {
        aggregates[key] = {
          key,
          clicks: 0,
          conversions: 0,
          revenue: 0,
          cost: 0,
          leads: 0,
        }
      }

      aggregates[key].clicks += row.clicks || 0
      aggregates[key].conversions += row.conversions || 0
      aggregates[key].revenue += parseFloat(row.revenue) || 0
      aggregates[key].cost += parseFloat(row.cost) || 0
      aggregates[key].leads += row.leads || 0
    })

    // Calculate derived metrics
    const result = Object.values(aggregates).map((agg: any) => ({
      ...agg,
      conversion_rate: agg.clicks > 0 ? (agg.conversions / agg.clicks) * 100 : 0,
      epc: agg.clicks > 0 ? agg.revenue / agg.clicks : 0,
      roi: agg.cost > 0 ? ((agg.revenue - agg.cost) / agg.cost) * 100 : 0,
    }))

    return NextResponse.json({ data: result })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
