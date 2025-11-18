import { router } from './server'
import { campaignsRouter } from './routers/campaigns.router'
import { kpisRouter } from './routers/kpis.router'
import { syncRouter } from './routers/sync.router'

export const appRouter = router({
  campaigns: campaignsRouter,
  kpis: kpisRouter,
  sync: syncRouter,
})

export type AppRouter = typeof appRouter
