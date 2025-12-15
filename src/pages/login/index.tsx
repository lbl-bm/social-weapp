// 登录页面（MVVM：页面作为 ViewModel 与 View 的装配者）
import React, { useEffect } from 'react'
import Taro from '@tarojs/taro'
import { LoginView, useLoginViewModel } from '@/modules/auth'
import { useAppSelector } from '@/store/hooks'
import { withLayout } from '../layouts'

function LoginPage() {
  const isLoggedIn = useAppSelector((s) => s.user.isLoggedIn)
  const vm = useLoginViewModel()

  // 如果已登录，自动跳转到首页
  useEffect(() => {
    if (isLoggedIn) {
      Taro.reLaunch({
        url: '/pages/discover/index'
      })
    }
  }, [isLoggedIn])

  // 已登录时不渲染登录界面
  if (isLoggedIn) {
    return null
  }

  return <LoginView {...vm} />
}

// 使用BaseLayout布局包装登录页（无导航栏）
export default withLayout(LoginPage, {
  type: 'base'
})
