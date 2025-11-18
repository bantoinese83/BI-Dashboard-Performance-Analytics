import { z } from 'zod'
import { router, publicProcedure } from '../server'
import { createApiClient } from '@/lib/api-client'

export const syncRouter = router({
  trigger: publicProcedure
    .input(
      z.object({
        mode: z.enum(['full', 'campaigns', 'metrics']).default('full'),
        daysBack: z.number().int().positive().default(7),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const apiClient = createApiClient()

      if (!apiClient) {
        throw new Error('External API not configured')
      }

      // Sync campaigns
      if (input.mode === 'campaigns' || input.mode === 'full') {
        const externalCampaigns = await apiClient.fetchCampaigns()
        for (const extCampaign of externalCampaigns) {
          await ctx.supabase.from('campaigns').upsert(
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

      // Sync metrics
      if (input.mode === 'metrics' || input.mode === 'full') {
        const endDate = new Date()
        const startDate = new Date()
        startDate.setDate(startDate.getDate() - input.daysBack)

        const externalMetrics = await apiClient.fetchMetrics(startDate, endDate)
        let synced = 0

        for (const metric of externalMetrics) {
          const { error } = await ctx.supabase.from('performance_metrics').upsert(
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

        await ctx.supabase.from('api_sync_log').insert({
          source: 'external_api',
          status: 'success',
          records_synced: synced,
        })
      }

      return { success: true, message: `Sync completed: ${input.mode} mode` }
    }),
})
