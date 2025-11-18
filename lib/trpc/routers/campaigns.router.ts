import { z } from 'zod'
import { router, publicProcedure } from '../server'
import { Campaign } from '@/lib/db.types'

export const campaignsRouter = router({
  list: publicProcedure
    .input(
      z
        .object({
          source: z.string().optional(),
        })
        .optional()
    )
    .query(async ({ ctx, input }) => {
      let query = ctx.supabase
        .from('campaigns')
        .select('*')
        .order('created_at', { ascending: false })

      if (input?.source) {
        query = query.eq('source', input.source)
      }

      const { data, error } = await query

      if (error) {
        throw new Error(error.message)
      }

      return (data || []) as Campaign[]
    }),
})
