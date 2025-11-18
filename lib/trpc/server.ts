import { initTRPC } from '@trpc/server'
import { createServerClient } from '@/lib/supabase'
import { ZodError } from 'zod'

export interface Context {
  supabase: ReturnType<typeof createServerClient>
}

const t = initTRPC.context<Context>().create({
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError: error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    }
  },
})

export function createContext(): Context {
  return {
    supabase: createServerClient(),
  }
}

export const router = t.router
export const publicProcedure = t.procedure
