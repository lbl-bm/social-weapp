// 主页面堆栈导航布局组件
import React, { ReactNode } from 'react'
import { View, Text } from '@tarojs/components'
import BaseLayout from './BaseLayout'
import Taro from '@tarojs/taro'

interface MainLayoutProps {
  children: ReactNode
  title?: string
  showBack?: boolean
  onBack?: () => void
}

/**
 * 主页面堆栈导航布局
 * 提供统一的页面标题栏和返回功能
 */
export default function MainLayout({
  children,
  title = '',
  showBack = false,
  onBack
}: MainLayoutProps) {
  const handleBack = () => {
    if (onBack) {
      onBack()
      return
    }
    try {
      const pages: any[] = (Taro as any).getCurrentPages?.() || []
      if (Array.isArray(pages) && pages.length > 1) {
        Taro.navigateBack()
        return
      }
      Taro.redirectTo({ url: '/pages/discover/index' })
    } catch {
      try { Taro.redirectTo({ url: '/pages/discover/index' }) } catch {}
    }
  }

  return (
    <BaseLayout>
      {title && (
        <View className="main-layout-header">
          {showBack && (
            <View className="back-button" onClick={handleBack}>
              <Text style={{ fontSize: '24px' }}>←</Text>
            </View>
          )}
          <Text className="header-title">{title}</Text>
          {showBack && <View style={{ width: '40px' }} />}
        </View>
      )}
      <View className="main-layout-content">
        {children}
      </View>
    </BaseLayout>
  )
}
