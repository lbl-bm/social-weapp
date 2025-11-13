// 底部标签导航布局组件
import React, { ReactNode, useEffect } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import BottomTabBar from '../../components/BottomTabBar'

interface TabLayoutProps {
  children: ReactNode
  activeTab?: 'discover' | 'activities' | 'notifications' | 'profile' | 'home' | 'wall'
}

/**
 * 底部标签导航布局
 * 当前隐藏了tab栏，但保留结构以便后续启用
 */
export default function TabLayout({ children, activeTab = 'discover' }: TabLayoutProps) {
  useEffect(() => {
    Taro.hideTabBar({})
  }, [])

  return React.createElement(
    View,
    { className: 'tab-layout' },
    // 主内容区域
    React.createElement(
      View,
      { className: 'tab-layout-content' },
      children
    ),
    React.createElement(BottomTabBar, { active: ['discover','activities','notifications','profile'].includes(activeTab as any) ? activeTab as any : 'discover' })
  )
}
