/**
 * 用户信息 Slice
 */
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Taro from '@tarojs/taro'

export interface UserInfo {
  id: string
  nickname: string
  avatar: string
  gender?: 'male' | 'female' | 'other'
  age?: number
  bio?: string
  intro?: string
  city?: string
  interests?: string[]
  tags?: { id: string; weight: number }[]
}

interface UserState {
  userInfo: UserInfo | null
  isLoggedIn: boolean
  token: string | null
}

// 从本地存储恢复状态
const getInitialState = (): UserState => {
  try {
    const userInfo = Taro.getStorageSync('userInfo') || null
    const token = Taro.getStorageSync('token') || null
    return {
      userInfo,
      token,
      isLoggedIn: !!userInfo && !!token,
    }
  } catch {
    return {
      userInfo: null,
      token: null,
      isLoggedIn: false,
    }
  }
}

const userSlice = createSlice({
  name: 'user',
  initialState: getInitialState(),
  reducers: {
    setUserInfo: (state, action: PayloadAction<UserInfo>) => {
      state.userInfo = action.payload
      state.isLoggedIn = !!action.payload && !!state.token
      Taro.setStorageSync('userInfo', action.payload)
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload
      state.isLoggedIn = !!state.userInfo && !!action.payload
      Taro.setStorageSync('token', action.payload)
    },
    login: (state, action: PayloadAction<{ userInfo: UserInfo; token: string }>) => {
      state.userInfo = action.payload.userInfo
      state.token = action.payload.token
      state.isLoggedIn = true
      Taro.setStorageSync('userInfo', action.payload.userInfo)
      Taro.setStorageSync('token', action.payload.token)
    },
    logout: (state) => {
      state.userInfo = null
      state.token = null
      state.isLoggedIn = false
      Taro.removeStorageSync('userInfo')
      Taro.removeStorageSync('token')
    },
    updateUserInfo: (state, action: PayloadAction<Partial<UserInfo>>) => {
      if (state.userInfo) {
        state.userInfo = { ...state.userInfo, ...action.payload }
        Taro.setStorageSync('userInfo', state.userInfo)
      }
    },
  },
})

export const { setUserInfo, setToken, login, logout, updateUserInfo } = userSlice.actions
export default userSlice.reducer
