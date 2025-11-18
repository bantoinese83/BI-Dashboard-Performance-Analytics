export type UserRole = 'admin' | 'analyst'

export interface Campaign {
  id: string
  name: string
  source: string
  sub_id: string | null
  created_at: string
  updated_at: string
}

export interface PerformanceMetric {
  id: string
  campaign_id: string
  date: string
  hour: number | null
  clicks: number
  conversions: number
  revenue: number
  cost: number
  leads: number
  created_at: string
}

export interface KPISummary {
  campaign_id: string
  campaign_name: string
  source: string
  sub_id: string | null
  date: string
  hour: number | null
  clicks: number
  conversions: number
  revenue: number
  cost: number
  leads: number
  conversion_rate: number
  epc: number
  roi: number
}
