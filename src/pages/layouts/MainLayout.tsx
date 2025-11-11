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
  // 处理返回操作
  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      Taro.navigateBack()
    }
  }

  return React.createElement(
    BaseLayout,
    null,
    title && React.createElement(
      View,
      { className: 'main-layout-header' },
      showBack && React.createElement(
        View,
        { className: 'back-button', onClick: handleBack },
        React.createElement(
          Text,
          { style: { fontSize: '24px' } },
          '←'
        )
      ),
      React.createElement(
        Text,
        { className: 'header-title' },
        title
      ),
      showBack && React.createElement(
        View,
        { style: { width: '40px' } },
        null
      )
    ),
    React.createElement(
      View,
      { className: 'main-layout-content' },
      children
    )
  )
}