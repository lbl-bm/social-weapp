import React from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

type TabKey = 'discover' | 'activities' | 'notifications' | 'profile'

const TABS: Array<{ key: TabKey; text: string; url: string }> = [
  { key: 'discover', text: '首页', url: '/pages/discover/index' },
  { key: 'activities', text: '发现', url: '/pages/activities/index' },
  { key: 'notifications', text: '互动', url: '/pages/notifications/index' },
  { key: 'profile', text: '我的', url: '/pages/profile/index' }
]

export default function BottomTabBar({ active }: { active: TabKey }) {
  return (
    <View className='bottom-tab-bar'>
      {TABS.map((t) => (
        <View
          key={t.key}
          className={`item ${active === t.key ? 'active' : ''}`}
          hoverClass='item-hover'
          hoverStayTime={100}
          onClick={() => Taro.switchTab({ url: t.url })}
        >
          <Text className='label'>{t.text}</Text>
        </View>
      ))}
    </View>
  )
}
