// 基础布局容器组件
import React, { ReactNode } from 'react'
import { View } from '@tarojs/components'

interface BaseLayoutProps {
  children: ReactNode
  className?: string
  style?: any
}

/**
 * 基础布局容器
 * 提供统一的页面容器结构，处理基础样式和布局
 */
export default function BaseLayout({ children, className = '', style = {} }: BaseLayoutProps) {
  return React.createElement(
    View,
    { className: `base-layout ${className}`, style: style },
    children
  )
}