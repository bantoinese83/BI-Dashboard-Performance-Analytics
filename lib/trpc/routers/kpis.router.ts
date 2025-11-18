import { z } from 'zod'
import { router, publicProcedure } from '../server'
import { KPISummary } from '@/lib/db.types'

export const kpisRouter = router({
  list: publicProcedure
    .input(
      z.object({
        startDate: z.string(),
        endDate: z.string(),
        campaignId: z.string().optional(),
        source: z.string().optional(),
        subId: z.string().optional(),
        groupBy: z.enum(['day', 'hour']).optional().default('day'),
      })
    )
    .query(async ({ ctx, input }) => {
      // Build query efficiently with conditional filters
      let query = ctx.supabase
        .from('kpi_summary')
        .select('*')
        .gte('date', input.startDate)
        .lte('date', input.endDate)

      // Apply filters conditionally (more efficient than chaining all)
      if (input.campaignId) {
        query = query.eq('campaign_id', input.campaignId)
      }

      if (input.source) {
        query = query.eq('source', input.source)
      }

      if (input.subId) {
        query = query.eq('sub_id', input.subId)
      }

      // Filter by groupBy before ordering (more efficient)
      if (input.groupBy === 'day') {
        query = query.is('hour', null)
      }

      // Order after filtering (better for query planner)
      query = query.order('date', { ascending: false })

      const { data, error } = await query

      if (error) {
        throw new Error(error.message)
      }

      return (data || []) as KPISummary[]
    }),
})
