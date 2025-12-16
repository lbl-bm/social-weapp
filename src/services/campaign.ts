import { get } from './api'
import { USE_MOCK } from '@/config'
import { mockFetchCampaignDetail, mockFetchCampaignSummaries } from '@/mocks'

export type CampaignSummary = {
  id: string
  type: 'campaign'
  title: string
  description: string
  banner?: string
  tag?: string
  ctaText?: string
  heat?: number
  reward?: string
  startDate?: string
  endDate?: string
}

export type CampaignDetail = CampaignSummary & {
  body: string[]
  tips: string[]
  timeline: { title: string; desc: string }[]
}

export async function fetchCampaignSummaries(seed = 0): Promise<CampaignSummary[]> {
  if (USE_MOCK) {
    return mockFetchCampaignSummaries(seed)
  }
  try {
    const resp = await get<CampaignSummary[]>('/v1/campaigns')
    if (Array.isArray(resp) && resp.length) {
      return resp.map((item) => ({ ...item, type: 'campaign' }))
    }
    return []
  } catch (e) {
    // mock fallback
    if (USE_MOCK) {
      return mockFetchCampaignSummaries(seed)
    }
    throw e
  }
}

export async function fetchCampaignDetail(id: string): Promise<CampaignDetail> {
  if (USE_MOCK) {
    return mockFetchCampaignDetail(id)
  }
  try {
    const resp = await get<CampaignDetail>('/v1/campaigns/detail', { id })
    if (resp && resp.id) return resp
  } catch (e) {
    // mock fallback
    if (USE_MOCK) {
      return mockFetchCampaignDetail(id)
    }
    throw e
  }
}

