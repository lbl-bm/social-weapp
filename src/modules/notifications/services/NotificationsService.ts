import { get } from '@/services/api'
import type { NotificationItem } from '../types'
import { USE_MOCK } from '@/config'
import { mockFetchNotifications } from '@/mocks'

export async function fetchNotifications(params?: { page?: number; size?: number; category?: string }): Promise<any> {
  if (USE_MOCK) {
    return mockFetchNotifications(params)
  }

  const resp = await get<{ items: NotificationItem[] }>('/v1/notifications', params || {})
  return resp
}

