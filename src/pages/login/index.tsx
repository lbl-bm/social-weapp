// 登录页面（MVVM：页面作为 ViewModel 与 View 的装配者）
import React, { useEffect } from 'react'
import Taro from '@tarojs/taro'
import { LoginView, useLoginViewModel } from '@/modules/auth'
import { useUserStore } from '@/store/userStore'
import { withLayout } from '../layouts'

function LoginPage() {
  const { state } = useUserStore()
  const vm = useLoginViewModel()

  // 如果已登录，自动跳转到首页
  useEffect(() => {
    if (state.isLoggedIn) {
      Taro.switchTab({
        url: '/pages/discover/index'
      })
    }
  }, [state.isLoggedIn])

  // 已登录时不渲染登录界面
  if (state.isLoggedIn) {
    return null
  }

  return <LoginView {...vm} />
}

// 使用BaseLayout布局包装登录页（无导航栏）
export default withLayout(LoginPage, {
  type: 'base'
})
