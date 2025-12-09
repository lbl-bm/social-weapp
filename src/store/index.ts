/**
 * Redux Store 配置
 * 使用 Redux Toolkit 作为全局状态管理基石
 */
import { configureStore } from '@reduxjs/toolkit'
import userReducer from './slices/userSlice'
import preferencesReducer from './slices/preferencesSlice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    preferences: preferencesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Taro 环境需要禁用序列化检查
    }),
})

// 导出类型
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
