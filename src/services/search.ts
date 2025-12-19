/**
 * 搜索服务
 */

import { get, post } from './api'
import type { WaterfallItem } from '@/components/WaterfallList'
import { USE_MOCK } from '@/config'
import { mockSearchContent, mockGetSearchHistory, mockAddSearchHistory, mockClearSearchHistory } from '@/mocks/search'

/**
 * 搜索内容
 */
export async function searchContent(keyword: string): Promise<WaterfallItem[]> {
  if (USE_MOCK) {
    return mockSearchContent(keyword)
  }

  const resp = await get<{ items: WaterfallItem[] }>('/v1/search', { keyword })
  return resp?.items || []
}

/**
 * 获取搜索历史
 */
export async function getSearchHistory(): Promise<string[]> {
  if (USE_MOCK) {
    return mockGetSearchHistory()
  }

  const resp = await get<{ items: string[] }>('/v1/search/history')
  return resp?.items || []
}

/**
 * 添加搜索历史
 */
export async function addSearchHistory(keyword: string): Promise<void> {
  if (USE_MOCK) {
    return mockAddSearchHistory(keyword)
  }

  return post('/v1/search/history', { keyword })
}

/**
 * 清空搜索历史
 */
export async function clearSearchHistory(): Promise<void> {
  if (USE_MOCK) {
    return mockClearSearchHistory()
  }

  return post('/v1/search/history/clear')
}
