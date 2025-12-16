import type { WaterfallItem } from '@/components/WaterfallList/index'
import { get } from '@/services/api'
import { USE_MOCK } from '@/config'
import { mockFetchWallFeed } from '@/mocks'

export async function fetchWallFeed(
  cursor?: string,
  opts?: { q?: string; scope?: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all'; date?: string }
): Promise<{ items: WaterfallItem[]; next_cursor?: string }> {
  if (USE_MOCK) {
    return mockFetchWallFeed(cursor, opts)
  }

  return get<{ items: WaterfallItem[]; next_cursor?: string }>('/v1/wall/feed', {
    cursor,
    ...(opts || {}),
  })
}
