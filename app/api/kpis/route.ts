import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { KPISummary } from '@/lib/db.types'

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient()
    const searchParams = request.nextUrl.searchParams

    const startDate =
      searchParams.get('start_date') ||
      new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const endDate = searchParams.get('end_date') || new Date().toISOString().split('T')[0]
    const campaignId = searchParams.get('campaign_id')
    const source = searchParams.get('source')
    const subId = searchParams.get('sub_id')
    const groupBy = searchParams.get('group_by') || 'day' // 'day' or 'hour'

    let query = supabase
      .from('kpi_summary')
      .select('*')
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: false })

    if (campaignId) {
      query = query.eq('campaign_id', campaignId)
    }

    if (source) {
      query = query.eq('source', source)
    }

    if (subId) {
      query = query.eq('sub_id', subId)
    }

    if (groupBy === 'day') {
      query = query.is('hour', null)
    }

    const { data, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data: data as KPISummary[] })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
