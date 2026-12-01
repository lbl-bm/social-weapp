import React, { PropsWithChildren, useEffect } from 'react'
import Taro from '@tarojs/taro'
import './app.scss'
import { USE_MOCK } from './config/featureFlags'
import { Provider } from 'react-redux'
import { store } from './store'
import { useAppSelector } from './store/hooks'

// 登录状态检查组件：未登录用户访问需要登录的页面时，自动跳转到登录页面
function AuthChecker({ children }: { children: React.ReactElement }) {
  const isLoggedIn = useAppSelector((s) => s.user.isLoggedIn)

  useEffect(() => {
    // 延迟检查，确保页面已初始化
    const timer = setTimeout(() => {
      const pages = Taro.getCurrentPages()
      if (pages.length === 0) return

      const currentPage = pages[pages.length - 1]
      const currentRoute = currentPage?.route || ''

      // 登录页不需要检查
      if (currentRoute.includes('login')) {
        return
      }

      // 发现页允许未登录访问
      if (!USE_MOCK && !isLoggedIn && !currentRoute.includes('discover')) {
        Taro.redirectTo({
          url: '/pages/login/index'
        })
      }
    }, 100)

    return () => clearTimeout(timer)
  }, [isLoggedIn])

  return children
}

// 应用入口组件：负责应用级生命周期与全局样式，只渲染 children
function AppContent(props: PropsWithChildren<unknown>) {
  // 应用启动时机，可用于初始化逻辑
  useEffect(() => {
    // 在此可进行全局初始化，如日志上报、权限检查等
  }, [])

  // Taro 要求返回 children 以挂载页面
  return (
    <AuthChecker>
      {props.children as React.ReactElement}
    </AuthChecker>
  )
}

// 使用 UserProvider 包裹整个应用
export default function App(props: PropsWithChildren<unknown>) {
  return (
    <Provider store={store}>
      <AppContent {...props} />
    </Provider>
  )
}