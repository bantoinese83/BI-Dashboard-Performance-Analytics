#!/usr/bin/env tsx
/**
 * Data sync script for pulling metrics from external APIs into Supabase
 * Run this via cron or scheduled job for hourly/daily refreshes
 */

import { createServerClient } from '../lib/supabase'
import { createApiClient } from '../lib/api-client'

const supabase = createServerClient()
const apiClient = createApiClient()

async function syncCampaigns() {
  if (!apiClient) {
    console.log('No external API configured, skipping campaign sync')
    return
  }

  try {
    const externalCampaigns = await apiClient.fetchCampaigns()

    for (const extCampaign of externalCampaigns) {
      // Upsert campaign
      const { error } = await supabase.from('campaigns').upsert(
        {
          id: extCampaign.id,
          name: extCampaign.name,
          source: extCampaign.source,
          sub_id: extCampaign.sub_id || null,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: 'id',
        }
      )

      if (error) {
        console.error(`Error syncing campaign ${extCampaign.id}:`, error)
      }
    }

    console.log(`Synced ${externalCampaigns.length} campaigns`)
  } catch (error) {
    console.error('Campaign sync failed:', error)
    throw error
  }
}

async function syncMetrics(daysBack: number = 7) {
  if (!apiClient) {
    console.log('No external API configured, skipping metrics sync')
    return
  }

  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - daysBack)

  try {
    const externalMetrics = await apiClient.fetchMetrics(startDate, endDate)
    let synced = 0
    let errors = 0

    for (const metric of externalMetrics) {
      // First ensure campaign exists
      const { data: campaign } = await supabase
        .from('campaigns')
        .select('id')
        .eq('id', metric.campaign_id)
        .single()

      if (!campaign) {
        console.warn(`Campaign ${metric.campaign_id} not found, skipping metric`)
        errors++
        continue
      }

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
        {
          onConflict: 'campaign_id,date,hour',
        }
      )

      if (error) {
        console.error(`Error syncing metric for ${metric.campaign_id}:`, error)
        errors++
      } else {
        synced++
      }
    }

    // Log sync result
    await supabase.from('api_sync_log').insert({
      source: 'external_api',
      status: errors > 0 ? (synced > 0 ? 'partial' : 'error') : 'success',
      records_synced: synced,
      error_message: errors > 0 ? `${errors} records failed to sync` : null,
    })

    console.log(`Synced ${synced} metrics, ${errors} errors`)
  } catch (error) {
    await supabase.from('api_sync_log').insert({
      source: 'external_api',
      status: 'error',
      records_synced: 0,
      error_message: error instanceof Error ? error.message : 'Unknown error',
    })
    throw error
  }
}

async function main() {
  const args = process.argv.slice(2)
  const mode = args[0] || 'full'
  const daysBack = parseInt(args[1]) || 7

  console.log(`Starting sync in ${mode} mode...`)

  try {
    if (mode === 'campaigns' || mode === 'full') {
      await syncCampaigns()
    }

    if (mode === 'metrics' || mode === 'full') {
      await syncMetrics(daysBack)
    }

    console.log('Sync completed successfully')
    process.exit(0)
  } catch (error) {
    console.error('Sync failed:', error)
    process.exit(1)
  }
}

main()
