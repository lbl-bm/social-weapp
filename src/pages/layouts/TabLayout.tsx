// 底部标签导航布局组件
import React, { ReactNode, useEffect } from 'react'
import { View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import BottomTabBar from '../../components/BottomTabBar'
import '../../components/BottomTabBar/index.scss'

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

  const active = (['discover', 'activities', 'notifications', 'profile'] as const).includes(activeTab as any)
    ? (activeTab as any)
    : 'discover'

  return (
    <View className="tab-layout">
      <View className="tab-layout-content">
        {children}
      </View>
      <BottomTabBar active={active} />
    </View>
  )
}
