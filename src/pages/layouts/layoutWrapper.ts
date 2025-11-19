// 布局包装器，提供通用的页面包装功能
import React, { ReactNode } from 'react'
import BaseLayout from './BaseLayout'
import MainLayout from './MainLayout'

interface LayoutWrapperProps {
  children: ReactNode
  type?: 'base' | 'main'
  title?: string
  showBack?: boolean
  onBack?: () => void
}

/**
 * 布局包装器
 * 根据页面类型提供不同的布局容器
 * 避免在每个页面中重复编写相同的布局代码
 */
export default function layoutWrapper({
  children,
  type = 'base',
  title = '',
  showBack = false,
  onBack
}: LayoutWrapperProps) {
  // 根据类型选择不同的布局组件
  switch (type) {
    case 'main':
      return React.createElement(
        MainLayout,
        {
          title: title,
          showBack: showBack,
          onBack: onBack,
          children: children
        }
      )
    case 'base':
    default:
      return React.createElement(
        BaseLayout,
        { children: children }
      )
  }
}

// 导出高阶组件形式，便于页面组件使用
export function withLayout(
  Component: React.ComponentType,
  options: Omit<LayoutWrapperProps, 'children'> = {}
) {
  return function LayoutWrappedComponent(props: any) {
    return layoutWrapper({...options, children: React.createElement(Component, props)})
  }
}
