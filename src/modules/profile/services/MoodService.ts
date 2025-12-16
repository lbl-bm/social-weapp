import { del, get, post, put } from '@/services/api'
import type { MoodEditForm, MoodItem } from '../types'
import { USE_MOCK } from '@/config'
import { mockCreateMood, mockDeleteMood, mockFetchMoodsRange, mockUpdateMood } from '@/mocks'

export async function fetchMoodsRange(endDate: string, days: number): Promise<MoodItem[]> {
  if (USE_MOCK) {
    return mockFetchMoodsRange(endDate, days)
  }

  const resp = await get<{ items: MoodItem[] }>('/v1/moods', { endDate, days })
  return resp?.items || []
}

export async function createMood(payload: { title?: string; text: string; durationHours?: number; useLocation?: boolean; scope?: 'activity' | 'topic' | 'profile'; date: string }): Promise<MoodItem> {
  if (USE_MOCK) {
    return mockCreateMood(payload)
  }

  return post<MoodItem>('/v1/moods', payload)
}

export async function updateMood(id: string, payload: MoodEditForm): Promise<MoodItem> {
  if (USE_MOCK) {
    return mockUpdateMood(id, payload)
  }

  return put<MoodItem>(`/v1/moods/${id}`, payload)
}

export async function deleteMood(id: string): Promise<void> {
  if (USE_MOCK) {
    return mockDeleteMood(id)
  }

  try {
    await del(`/v1/moods/${id}`)
  } catch (error) {
    console.error('[MoodService] deleteMood failed:', error)
    throw new Error('删除失败，请稍后再试')
  }
}
