// 底部标签导航布局组件
import React, { ReactNode } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'

interface TabLayoutProps {
  children: ReactNode
  activeTab?: 'home' | 'wall'
}

/**
 * 底部标签导航布局
 * 当前隐藏了tab栏，但保留结构以便后续启用
 */
export default function TabLayout({ children, activeTab = 'home' }: TabLayoutProps) {
  // 处理tab切换
  const handleTabChange = (e: any) => {
    const { index } = e.detail
    const tabs = ['/pages/home/index', '/pages/wall/index']
    Taro.switchTab({ url: tabs[index] })
  }

  return React.createElement(
    View,
    { className: 'tab-layout' },
    // 主内容区域
    React.createElement(
      View,
      { className: 'tab-layout-content' },
      children
    ),
    // 底部标签栏（当前隐藏，使用自定义view代替不存在的TabBar）
    React.createElement(
      View,
      { 
        className: 'tab-bar-container',
        style: { display: 'none' } // 隐藏tab栏
      },
      React.createElement(
        View,
        { className: 'tab-bar' },
        React.createElement(
          View,
          { 
            className: `tab-bar-item ${activeTab === 'home' ? 'active' : ''}`,
            onClick: () => handleTabChange({ detail: { index: 0 } })
          },
          React.createElement(Text, null, '首页')
        ),
        React.createElement(
          View,
          { 
            className: `tab-bar-item ${activeTab === 'wall' ? 'active' : ''}`,
            onClick: () => handleTabChange({ detail: { index: 1 } })
          },
          React.createElement(Text, null, '心愿墙')
        )
      )
    )
  )
}