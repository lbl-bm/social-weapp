/**
 * 标签服务
 */

import { get, post, put, del } from './api'
import type { Tag, TagWithWeight } from '@/types'
import { USE_MOCK } from '@/config'
import { mockFetchTags, mockAddUserTag, mockUpdateTagWeight, mockRemoveUserTag } from '@/mocks/tags'

/**
 * 获取所有标签
 */
export async function fetchTags(params?: { category?: string; keyword?: string }): Promise<Tag[]> {
  if (USE_MOCK) {
    return mockFetchTags(params)
  }

  const resp = await get<{ items: Tag[] }>('/v1/tags', params)
  return resp?.items || []
}

/**
 * 获取用户标签
 */
export async function fetchUserTags(): Promise<TagWithWeight[]> {
  if (USE_MOCK) {
    return mockFetchTags().then(tags => 
      tags.slice(0, 5).map((tag, idx) => ({
        id: tag.id,
        weight: Math.max(1, 5 - idx)
      }))
    )
  }

  const resp = await get<{ items: TagWithWeight[] }>('/v1/user/tags')
  return resp?.items || []
}

/**
 * 添加用户标签
 */
export async function addUserTag(tagId: string, weight: number = 1): Promise<TagWithWeight> {
  if (USE_MOCK) {
    return mockAddUserTag(tagId, weight)
  }

  return post<TagWithWeight>('/v1/user/tags', { tagId, weight })
}

/**
 * 更新标签权重
 */
export async function updateTagWeight(tagId: string, weight: number): Promise<TagWithWeight> {
  if (USE_MOCK) {
    return mockUpdateTagWeight(tagId, weight)
  }

  return put<TagWithWeight>(`/v1/user/tags/${tagId}`, { weight })
}

/**
 * 删除用户标签
 */
export async function removeUserTag(tagId: string): Promise<void> {
  if (USE_MOCK) {
    return mockRemoveUserTag(tagId)
  }

  return del(`/v1/user/tags/${tagId}`)
}

/**
 * 搜索标签
 */
export async function searchTags(keyword: string): Promise<Tag[]> {
  if (USE_MOCK) {
    return mockFetchTags({ keyword })
  }

  const resp = await get<{ items: Tag[] }>('/v1/tags/search', { keyword })
  return resp?.items || []
}
