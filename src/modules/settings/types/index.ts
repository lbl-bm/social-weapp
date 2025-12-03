export type SettingsData = {
  notifyLike: boolean
  notifyComment: boolean
  notifyFollow: boolean
  privacyFriendsOnly: boolean
  privacyAnonymous: boolean
  locationEnabled: boolean
}

export interface SettingsService {
  fetchSettings: () => Promise<SettingsData>
  updateSettings: (payload: SettingsData) => Promise<SettingsData>
}
