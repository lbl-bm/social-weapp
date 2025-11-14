/**
 * 用户状态管理
 * 使用zustand进行轻量级状态管理
 * 
 * 如果不想引入zustand，也可以使用React Context
 */

// 如果使用zustand，取消下面的注释
// import { create } from 'zustand'
// import { persist } from 'zustand/middleware'

// 用户信息类型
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
  
  // Actions
  setUserInfo: (userInfo: UserInfo) => void
  setToken: (token: string) => void
  login: (userInfo: UserInfo, token: string) => void
  logout: () => void
  updateUserInfo: (partial: Partial<UserInfo>) => void
}

// 方案1: 使用zustand（推荐，轻量且强大）
// export const useUserStore = create<UserState>()(
//   persist(
//     (set) => ({
//       userInfo: null,
//       isLoggedIn: false,
//       token: null,
//       
//       setUserInfo: (userInfo) => set({ userInfo }),
//       setToken: (token) => set({ token }),
//       login: (userInfo, token) => {
//         set({ userInfo, token, isLoggedIn: true })
//         // 同步到storage
//         Taro.setStorageSync('token', token)
//         Taro.setStorageSync('userInfo', userInfo)
//       },
//       logout: () => {
//         set({ userInfo: null, token: null, isLoggedIn: false })
//         Taro.removeStorageSync('token')
//         Taro.removeStorageSync('userInfo')
//       },
//       updateUserInfo: (partial) =>
//         set((state) => ({
//           userInfo: state.userInfo ? { ...state.userInfo, ...partial } : null,
//         })),
//     }),
//     {
//       name: 'user-storage',
//     }
//   )
// )

// 方案2: 使用React Context（无需额外依赖）
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import Taro from '@tarojs/taro'

const UserContext = createContext<{
  state: UserState
  actions: Omit<UserState, 'userInfo' | 'isLoggedIn' | 'token'>
} | null>(null)

export function UserProvider({ children }: { children: ReactNode }) {
  const [userInfo, setUserInfoState] = useState<UserInfo | null>(() => {
    // 从storage恢复
    try {
      return Taro.getStorageSync('userInfo') || null
    } catch {
      return null
    }
  })
  const [token, setTokenState] = useState<string | null>(() => {
    try {
      return Taro.getStorageSync('token') || null
    } catch {
      return null
    }
  })
  
  const isLoggedIn = !!userInfo && !!token
  
  const setUserInfo = useCallback((info: UserInfo) => {
    setUserInfoState(info)
    Taro.setStorageSync('userInfo', info)
  }, [])
  
  const setToken = useCallback((t: string) => {
    setTokenState(t)
    Taro.setStorageSync('token', t)
  }, [])
  
  const login = useCallback((info: UserInfo, t: string) => {
    setUserInfoState(info)
    setTokenState(t)
    Taro.setStorageSync('userInfo', info)
    Taro.setStorageSync('token', t)
  }, [])
  
  const logout = useCallback(() => {
    setUserInfoState(null)
    setTokenState(null)
    Taro.removeStorageSync('userInfo')
    Taro.removeStorageSync('token')
  }, [])
  
  const updateUserInfo = useCallback((partial: Partial<UserInfo>) => {
    setUserInfoState((prev) => (prev ? { ...prev, ...partial } : null))
    if (userInfo) {
      const updated = { ...userInfo, ...partial }
      Taro.setStorageSync('userInfo', updated)
    }
  }, [userInfo])
  
  const state: UserState = {
    userInfo,
    isLoggedIn,
    token,
    setUserInfo,
    setToken,
    login,
    logout,
    updateUserInfo,
  }
  
  return (
    <UserContext.Provider value={{ state, actions: state }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUserStore() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUserStore must be used within UserProvider')
  }
  return context
}

