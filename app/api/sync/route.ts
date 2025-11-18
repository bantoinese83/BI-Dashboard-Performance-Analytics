import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { createApiClient } from '@/lib/api-client'

// This endpoint triggers a data sync - should be protected in production
export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication check here
    // const session = await getSession(request)
    // if (!session || session.user.role !== 'admin') {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    // }

    const body = await request.json()
    const mode = body.mode || 'full'
    const daysBack = body.days_back || 7

    const supabase = createServerClient()
    const apiClient = createApiClient()

    // Sync campaigns
    if (mode === 'campaigns' || mode === 'full') {
      if (apiClient) {
        const externalCampaigns = await apiClient.fetchCampaigns()
        for (const extCampaign of externalCampaigns) {
          await supabase.from('campaigns').upsert(
            {
              id: extCampaign.id,
              name: extCampaign.name,
              source: extCampaign.source,
              sub_id: extCampaign.sub_id || null,
              updated_at: new Date().toISOString(),
            },
            { onConflict: 'id' }
          )
        }
      }
    }

    // Sync metrics
    if (mode === 'metrics' || mode === 'full') {
      if (apiClient) {
        const endDate = new Date()
        const startDate = new Date()
        startDate.setDate(startDate.getDate() - daysBack)

        const externalMetrics = await apiClient.fetchMetrics(startDate, endDate)
        let synced = 0

        for (const metric of externalMetrics) {
          const { error } = await supabase.from('performance_metrics').upsert(
            {
              campaign_id: metric.campaign_id,
              date: metric.date,
              hour: metric.hour || null,
              clicks: metric.clicks,
              conversions: metric.conversions,
              revenue: metric.revenue,
              cost: metric.cost,
              leads: metric.leads,
            },
            { onConflict: 'campaign_id,date,hour' }
          )

          if (!error) synced++
        }

        await supabase.from('api_sync_log').insert({
          source: 'external_api',
          status: 'success',
          records_synced: synced,
        })
      }
    }

    return NextResponse.json({
      success: true,
      message: `Sync completed: ${mode} mode`,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
