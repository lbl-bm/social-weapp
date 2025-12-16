import React from 'react'
import { View, Text } from '@tarojs/components'
import type { MoodItem } from '@/modules/profile/types'
import './index.scss'

type Props = {
  items: MoodItem[]
  onDelete?: (id: string) => void
  onEdit?: (item: MoodItem) => void
}

export default function MoodList({ items, onDelete, onEdit }: Props) {
  if (!items || items.length === 0) {
    return (
      <View className="mood-list-empty">
        <Text>暂无心情动态</Text>
      </View>
    )
  }

  return (
    <View className="mood-list">
      {items.map((it) => (
        <View key={it.id} className="mood-card">
          <View className="mood-card-header">
            <View className="mood-meta">
              {!!it.title && <Text className="mood-title">{it.title}</Text>}
              <Text className="mood-date">{it.date}</Text>
            </View>
            <View className="mood-actions">
              {onEdit && (
                <View className="mood-action" onClick={() => onEdit(it)}>
                  <Text>编辑</Text>
                </View>
              )}
              {onDelete && (
                <View className="mood-action danger" onClick={() => onDelete(it.id)}>
                  <Text>删除</Text>
                </View>
              )}
            </View>
          </View>
          <Text className="mood-text">{it.text}</Text>
        </View>
      ))}
    </View>
  )
}
