import type { DiscoverResponse } from '../types'
import { get } from '@/services/api'
import { USE_MOCK } from '@/config'
import { mockFetchDiscoverFeed } from '@/mocks'

export async function fetchDiscoverFeed(cursor?: string): Promise<DiscoverResponse> {
  // 开发环境强制使用 mock 数据
  // 如果 API_BASE_URL 是 localhost，或者不在生产环境，都使用 mock
  // 为了开发方便，暂时强制使用 mock 数据
  if (USE_MOCK) {
    return mockFetchDiscoverFeed(cursor)
  }

  const params: Record<string, any> = {}
  if (cursor) params.cursor = cursor
  return get<DiscoverResponse>('/v1/discover', params)
}

