import { trpc } from '@/lib/trpc/client'
import { DateRange, Filters } from '@/lib/services/api.service'
import { formatDate } from '@/lib/utils/date.utils'

export function useKPIs(dateRange: DateRange, filters: Filters) {
  const {
    data = [],
    isLoading,
    error,
  } = trpc.kpis.list.useQuery({
    startDate: formatDate(dateRange.start),
    endDate: formatDate(dateRange.end),
    source: filters.source || undefined,
    campaignId: filters.campaignId || undefined,
    groupBy: 'day',
  })

  return {
    data,
    loading: isLoading,
    error: error ? new Error(error.message) : null,
    refetch: () => {}, // tRPC handles refetching automatically
  }
}
