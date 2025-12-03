// 消息提醒页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text } from '@tarojs/components'
import { NotificationCard } from '../components/NotificationCard'
import type { NotificationItem } from '../types'
import './NotificationsView.scss'

type Chip = { key: 'all' | 'likes' | 'comments' | 'follows'; label: string }

type Props = {
  title: string
  chipList: readonly Chip[]
  activeChip: Chip['key']
  setActiveChip: (k: Chip['key']) => void
  items: NotificationItem[]
}

export default function NotificationsView({ title, chipList, activeChip, setActiveChip, items }: Props) {
  return (
    <View className="notifications-container">
      {/* 顶部标题 */}
      <Text className="activity-head">{title}</Text>

      {/* 顶部筛选chips */}
      <View className="chips">
        {chipList.map((c) => (
          <View
            key={c.key}
            className={activeChip === c.key ? 'chip active' : 'chip'}
            onClick={(e) => {
              ;(e as any).stopPropagation?.()
              setActiveChip(c.key)
            }}
          >
            <Text>{c.label}</Text>
          </View>
        ))}
      </View>

      {/* 列表 */}
      <View className="activity-list">
        {items.map((it) => (
          <NotificationCard key={it.id} item={it} />
        ))}
      </View>
    </View>
  )
}
