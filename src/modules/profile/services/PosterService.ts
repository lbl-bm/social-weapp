import { fetchWallFeed } from '@/modules/discover/services/WallFeedService'
import { del, post, put } from '@/services/api'
import type { PosterItem, PosterEditForm } from '../types'
import { USE_MOCK } from '@/config'
import { mockCreatePoster, mockDeletePoster, mockFetchPostersRange, mockUpdatePoster } from '@/mocks'

export async function createPoster(payload: { title: string; mood: string; topic?: string; cover?: string; date: string }): Promise<PosterItem> {
  if (USE_MOCK) {
    return mockCreatePoster(payload)
  }
  return post<PosterItem>('/v1/poster', payload)
}

export async function fetchPostersRange(endDate: string, days: number): Promise<PosterItem[]> {
  void days
  if (USE_MOCK) {
    return mockFetchPostersRange(endDate, days)
  }

  const resp = await fetchWallFeed(undefined, { scope: 'poster', date: endDate })
  const posters = (resp.items || []).filter((it: any) => it.type === 'poster')
  return posters as any
}

/**
 * 删除 Poster
 */
export async function deletePoster(id: string): Promise<void> {
  if (USE_MOCK) {
    return mockDeletePoster(id)
  }
  try {
    await del(`/v1/poster/${id}`)
  } catch (error) {
    console.error('[PosterService] deletePoster failed:', error)
    throw new Error('删除失败，请稍后再试')
  }
}

/**
 * 更新 Poster
 */
export async function updatePoster(id: string, data: PosterEditForm): Promise<PosterItem> {
  if (USE_MOCK) {
    return mockUpdatePoster(id, data)
  }

  return put<PosterItem>(`/v1/poster/${id}`, data)
}

