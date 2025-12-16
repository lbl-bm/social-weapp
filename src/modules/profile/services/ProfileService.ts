import { get, put } from '@/services/api'
import type { ProfileMe } from '../types'
import { USE_MOCK } from '@/config'
import { mockFetchProfileMe, mockUpdateProfileMe } from '@/mocks'

export async function fetchProfileMe(): Promise<ProfileMe> {
  if (USE_MOCK) {
    return mockFetchProfileMe()
  }

  return get<ProfileMe>('/v1/profile/me')
}

export async function updateProfileMe(payload: Partial<ProfileMe>): Promise<ProfileMe> {
  if (USE_MOCK) {
    return mockUpdateProfileMe(payload)
  }

  return put<ProfileMe>('/v1/profile/me', payload)
}