import { Campaign, KPISummary } from '@/lib/db.types'

export interface DateRange {
  start: Date
  end: Date
}

export interface Filters {
  source: string | null
  campaignId: string | null
}

export interface KPIParams extends Filters {
  startDate: string
  endDate: string
  groupBy?: 'day' | 'hour'
}

class ApiService {
  private baseUrl = '/api'

  async getCampaigns(source?: string | null): Promise<Campaign[]> {
    const params = new URLSearchParams()
    if (source) params.set('source', source)

    const res = await fetch(`${this.baseUrl}/campaigns?${params}`)
    const result = (await res.json()) as { data: Campaign[] }
    return result.data || []
  }

  async getKPIs(params: KPIParams): Promise<KPISummary[]> {
    const searchParams = new URLSearchParams()
    searchParams.set('start_date', params.startDate)
    searchParams.set('end_date', params.endDate)
    if (params.campaignId) searchParams.set('campaign_id', params.campaignId)
    if (params.source) searchParams.set('source', params.source)
    if (params.groupBy) searchParams.set('group_by', params.groupBy)

    const res = await fetch(`${this.baseUrl}/kpis?${searchParams}`)
    const result = (await res.json()) as { data: KPISummary[] }
    return result.data || []
  }

  async triggerSync(mode: 'full' | 'campaigns' | 'metrics' = 'full'): Promise<void> {
    const res = await fetch(`${this.baseUrl}/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode }),
    })

    const result = await res.json()
    if (!result.success) {
      throw new Error(result.error || 'Sync failed')
    }
  }
}

export const apiService = new ApiService()
