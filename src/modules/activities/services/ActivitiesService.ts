import { get } from '@/services/api'
import type { ActivitiesResponse } from '../types'
import { USE_MOCK } from '@/config'
import { mockFetchActivities } from '@/mocks'

export async function fetchActivities(): Promise<ActivitiesResponse> {
  if (USE_MOCK) {
    return mockFetchActivities()
  }

  return get<ActivitiesResponse>('/v1/activities')
}

