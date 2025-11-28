import { get, put } from '@/services/api'

export type SettingsData = {
  notifyLike: boolean
  notifyComment: boolean
  notifyFollow: boolean
  privacyFriendsOnly: boolean
  privacyAnonymous: boolean
  locationEnabled: boolean
}

const DEFAULT_SETTINGS: SettingsData = {
  notifyLike: true,
  notifyComment: true,
  notifyFollow: true,
  privacyFriendsOnly: false,
  privacyAnonymous: false,
  locationEnabled: false,
}

export async function fetchSettings(): Promise<SettingsData> {
  try {
    const resp = await get<SettingsData>('/v1/settings')
    if (resp && typeof resp === 'object') return { ...DEFAULT_SETTINGS, ...resp }
  } catch {}
  return DEFAULT_SETTINGS
}

export async function updateSettings(payload: SettingsData): Promise<SettingsData> {
  try {
    const resp = await put<SettingsData>('/v1/settings', payload)
    if (resp && typeof resp === 'object') return { ...DEFAULT_SETTINGS, ...resp }
  } catch {}
  return payload
}

