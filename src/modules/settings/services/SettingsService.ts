import { get, put } from '@/services/api'
import type { SettingsData } from '../types'
import { USE_MOCK } from '@/config'
import { DEFAULT_SETTINGS, mockFetchSettings, mockUpdateSettings } from '@/mocks'

export async function fetchSettings(): Promise<SettingsData> {
  if (USE_MOCK) {
    return mockFetchSettings()
  }

  const resp = await get<SettingsData>('/v1/settings')
  if (resp && typeof resp === 'object') return { ...DEFAULT_SETTINGS, ...resp }
  return DEFAULT_SETTINGS
}

export async function updateSettings(payload: SettingsData): Promise<SettingsData> {
  if (USE_MOCK) {
    return mockUpdateSettings(payload)
  }

  const resp = await put<SettingsData>('/v1/settings', payload)
  if (resp && typeof resp === 'object') return { ...DEFAULT_SETTINGS, ...resp }
  return payload
}

