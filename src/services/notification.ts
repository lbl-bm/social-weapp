/**
 * 通知服务
 */

import { get, post, put } from './api'
import type { Notification, NotificationGroup, MarkReadParams, PaginationParams, PaginationResponse } from '@/types'
import { USE_MOCK } from '@/config'
import { mockFetchNotifications, mockMarkNotificationsRead, mockGetUnreadCount } from '@/mocks/notifications'

/**
 * 获取通知列表
 */
export async function fetchNotifications(
  params?: PaginationParams & { type?: string }
): Promise<PaginationResponse<Notification>> {
  if (USE_MOCK) {
    return mockFetchNotifications(params)
  }

  return get<PaginationResponse<Notification>>('/v1/notifications', params)
}

/**
 * 标记通知为已读
 */
export async function markNotificationsRead(params: MarkReadParams): Promise<void> {
  if (USE_MOCK) {
    return mockMarkNotificationsRead(params)
  }

  return put('/v1/notifications/read', params)
}

/**
 * 获取未读数量
 */
export async function getUnreadCount(): Promise<number> {
  if (USE_MOCK) {
    return mockGetUnreadCount()
  }

  const resp = await get<{ count: number }>('/v1/notifications/unread-count')
  return resp?.count || 0
}

/**
 * 删除通知
 */
export async function deleteNotification(id: string): Promise<void> {
  if (USE_MOCK) {
    return Promise.resolve()
  }

  return post(`/v1/notifications/${id}/delete`)
}

/**
 * 批量删除通知
 */
export async function batchDeleteNotifications(ids: string[]): Promise<void> {
  if (USE_MOCK) {
    return Promise.resolve()
  }

  return post('/v1/notifications/batch-delete', { ids })
}
