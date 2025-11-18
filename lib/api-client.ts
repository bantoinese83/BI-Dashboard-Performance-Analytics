// Generic external API client for syncing performance data
// This is a template - replace with actual API endpoints

interface ExternalApiConfig {
  baseUrl: string
  apiKey: string
}

interface ExternalMetric {
  campaign_id: string
  date: string
  hour?: number
  clicks: number
  conversions: number
  revenue: number
  cost: number
  leads: number
}

export class ExternalApiClient {
  private config: ExternalApiConfig

  constructor(config: ExternalApiConfig) {
    this.config = config
  }

  async fetchMetrics(startDate: Date, endDate: Date): Promise<ExternalMetric[]> {
    // TODO: Replace with actual API call
    // This is a mock implementation
    const response = await fetch(
      `${this.config.baseUrl}/metrics?start=${startDate.toISOString()}&end=${endDate.toISOString()}`,
      {
        headers: {
          Authorization: `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    )

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return response.json()
  }

  async fetchCampaigns(): Promise<
    Array<{ id: string; name: string; source: string; sub_id?: string }>
  > {
    const response = await fetch(`${this.config.baseUrl}/campaigns`, {
      headers: {
        Authorization: `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return response.json()
  }
}

// Factory function for creating API client from env vars
export function createApiClient(): ExternalApiClient | null {
  const baseUrl = process.env.EXTERNAL_API_BASE_URL
  const apiKey = process.env.EXTERNAL_API_KEY

  if (!baseUrl || !apiKey) {
    return null
  }

  return new ExternalApiClient({ baseUrl, apiKey })
}
