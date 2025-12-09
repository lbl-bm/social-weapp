/**
 * 用户偏好设置 Slice
 */
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Taro from '@tarojs/taro'

interface PreferencesState {
  theme: 'light' | 'dark' | 'auto'
  language: 'zh-CN' | 'en-US'
  notificationsEnabled: boolean
  reduceMotion: boolean
}

const getInitialState = (): PreferencesState => {
  try {
    const preferences = Taro.getStorageSync('preferences')
    return preferences || {
      theme: 'auto',
      language: 'zh-CN',
      notificationsEnabled: true,
      reduceMotion: false,
    }
  } catch {
    return {
      theme: 'auto',
      language: 'zh-CN',
      notificationsEnabled: true,
      reduceMotion: false,
    }
  }
}

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: getInitialState(),
  reducers: {
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'auto'>) => {
      state.theme = action.payload
      Taro.setStorageSync('preferences', state)
    },
    setLanguage: (state, action: PayloadAction<'zh-CN' | 'en-US'>) => {
      state.language = action.payload
      Taro.setStorageSync('preferences', state)
    },
    setNotificationsEnabled: (state, action: PayloadAction<boolean>) => {
      state.notificationsEnabled = action.payload
      Taro.setStorageSync('preferences', state)
    },
    setReduceMotion: (state, action: PayloadAction<boolean>) => {
      state.reduceMotion = action.payload
      Taro.setStorageSync('preferences', state)
    },
  },
})

export const { setTheme, setLanguage, setNotificationsEnabled, setReduceMotion } = preferencesSlice.actions
export default preferencesSlice.reducer
