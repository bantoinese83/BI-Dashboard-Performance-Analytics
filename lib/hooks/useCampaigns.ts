import { trpc } from '@/lib/trpc/client'

export function useCampaigns(sourceFilter?: string | null) {
  const {
    data: campaigns = [],
    isLoading,
    error,
  } = trpc.campaigns.list.useQuery(sourceFilter ? { source: sourceFilter } : undefined)

  const sources = [...new Set(campaigns.map(c => c.source))]

  return {
    campaigns,
    sources,
    loading: isLoading,
    error: error ? new Error(error.message) : null,
    refetch: () => {}, // tRPC handles refetching automatically
  }
}
