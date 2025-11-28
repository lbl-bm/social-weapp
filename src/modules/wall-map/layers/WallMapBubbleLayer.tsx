import React from 'react'
import { View, Text } from '@tarojs/components'
import type { MapBubble } from '../services/WallMapService'
import type { BubbleRenderItem } from '../types'
import { isClusterItem } from '../types'
import { trackBubbleTap } from '../services/WallMapService'

type Props = {
  items: BubbleRenderItem[]
  reduceMotion?: boolean
  onClusterTap: () => void
  onSelectBubble: (bubble: MapBubble) => void
}

export default function WallMapBubbleLayer({ items, reduceMotion = false, onClusterTap, onSelectBubble }: Props) {
  return (
    <>
      {items.map((item) => {
        const style = { left: `${item.x}px`, top: `${item.y}px` }
        if (isClusterItem(item)) {
          return (
            <View
              className={`cluster-chip ${reduceMotion ? 'reduce' : ''}`}
              key={item.id}
              style={style}
              onClick={(e) => {
                e.stopPropagation()
                onClusterTap()
                try { trackBubbleTap({ id: item.id, type: 'cluster' }) } catch {}
              }}
            >
              <Text className="cluster-count">{item.count}</Text>
            </View>
          )
        }
        if (item.type === 'user') {
          return (
            <View
              className={`bubble bubble-user ${reduceMotion ? 'reduce' : ''}`}
              key={item.id}
              style={style}
              onClick={(e) => {
                e.stopPropagation()
                onSelectBubble(item)
                try { trackBubbleTap({ id: item.id, type: 'user' }) } catch {}
              }}
            >
              <View className="bubble-avatar" />
              <View className="bubble-texts">
                <Text className="bubble-name">{item.nickname}</Text>
                <Text className="bubble-sub">{item.mood} · {item.distanceText}</Text>
              </View>
            </View>
          )
        }
        return (
          <View
            className={`bubble bubble-topic ${reduceMotion ? 'reduce' : ''}`}
            key={item.id}
            style={style}
            onClick={(e) => {
              e.stopPropagation()
              onSelectBubble(item)
              try { trackBubbleTap({ id: item.id, type: 'topic' }) } catch {}
            }}
          >
            <View className="topic-dot" />
            <View className="bubble-texts">
              <Text className="topic-name">{item.topicName}</Text>
              <Text className="topic-sub">活跃度 {item.activeCount} · 墙纸 {item.posterCount}</Text>
            </View>
          </View>
        )
      })}
    </>
  )
}
