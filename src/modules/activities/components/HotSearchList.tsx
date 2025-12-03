import React from 'react'
import { View, Text } from '@tarojs/components'
import type { HotSearchItem } from '../types'

type Props = {
  items: HotSearchItem[]
  onItemClick: (item: HotSearchItem) => void
}

export const HotSearchList: React.FC<Props> = ({ items, onItemClick }) => {
  if (items.length === 0) return null

  return (
    <View className="section">
      <View className="section-header">
        <Text className="section-title">热搜TOP</Text>
      </View>
      <View className="hot-search-list">
        {items.map((item) => (
          <View
            key={item.id}
            className="hot-search-item"
            onClick={() => onItemClick(item)}
          >
            <View className="hot-search-rank">{item.rank}</View>
            <Text className="hot-search-keyword">{item.keyword}</Text>
            {item.hot && <View className="hot-search-badge">热</View>}
          </View>
        ))}
      </View>
    </View>
  )
}
