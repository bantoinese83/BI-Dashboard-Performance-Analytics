import { useState } from 'react'
import { trpc } from '@/lib/trpc/client'

export function useSync() {
  const [error, setError] = useState<Error | null>(null)
  const utils = trpc.useUtils()

  const syncMutation = trpc.sync.trigger.useMutation({
    onSuccess: () => {
      setError(null)
      // Invalidate queries to refetch fresh data
      utils.campaigns.list.invalidate()
      utils.kpis.list.invalidate()
    },
    onError: err => {
      setError(new Error(err.message))
    },
  })

  const sync = async (mode: 'full' | 'campaigns' | 'metrics' = 'full') => {
    try {
      await syncMutation.mutateAsync({ mode })
      return true
    } catch {
      return false
    }
  }

  return {
    sync,
    loading: syncMutation.isLoading,
    error,
  }
}
