// 消息提醒页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import './NotificationsView.scss'

type Chip = { key: 'all' | 'likes' | 'comments' | 'follows'; label: string }
type Item = {
  id: string
  user: string
  avatar?: string
  timeText: string
  actionText: string
  quoteText?: string
  thumb?: string
  alt?: boolean
}

type Props = {
  title: string
  chipList: readonly Chip[]
  activeChip: Chip['key']
  setActiveChip: (k: Chip['key']) => void
  items: Item[]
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
          <View key={it.id} className="item">
            {!!it.alt && <View className="dot alt" />}
            {!it.alt && <View className="dot" />}
            {it.avatar ? <Image className={it.alt ? 'avatar alt' : 'avatar'} src={it.avatar} mode="aspectFill" /> : <View className={it.alt ? 'avatar alt' : 'avatar'} />}
            <View className="content">
              <View className="line">
                <Text className="strong">{it.user}</Text>
                <Text className="muted"> {it.timeText}</Text>
              </View>
              <View className="line muted"><Text>{it.actionText}</Text></View>
              {!!it.quoteText && <View className={it.alt ? 'quote muted' : 'quote'}><Text>{it.quoteText}</Text></View>}
            </View>
            {!!it.thumb && (
              <Image className={it.alt ? 'thumb alt' : 'thumb'} src={it.thumb} mode="aspectFill" />
            )}
            {!it.thumb && (
              <View className="ghost"><Text>Button</Text></View>
            )}
          </View>
        ))}
      </View>
    </View>
  )
}
