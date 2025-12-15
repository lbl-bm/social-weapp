import type { SettingsData } from '@/modules/settings/types'

export const DEFAULT_SETTINGS: SettingsData = {
  notifyLike: true,
  notifyComment: true,
  notifyFollow: true,
  privacyFriendsOnly: false,
  privacyAnonymous: false,
  locationEnabled: false,
}

export function mockFetchSettings(): SettingsData {
  return DEFAULT_SETTINGS
}

export function mockUpdateSettings(payload: SettingsData): SettingsData {
  return payload
}
