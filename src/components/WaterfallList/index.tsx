import React, { useMemo } from 'react'
import { View, Text, Image } from '@tarojs/components'
import './index.scss'

export type WaterfallItem =
  | { id: string; type: 'poster'; image?: string; title?: string; today?: boolean }
  | { id: string; type: 'profile_summary'; avatar?: string; nickname?: string; intro?: string; today?: boolean }
  | { id: string; type: 'todolist'; title?: string; items?: string[]; today?: boolean }

type Props = {
  items: WaterfallItem[]
  columns?: number
  loadingMore?: boolean
  hasMore?: boolean
}

export default function WaterfallList({ items, columns = 2, loadingMore, hasMore }: Props) {
  const cols = Math.max(1, Math.min(4, columns))
  const distributed = useMemo(() => {
    const arr: WaterfallItem[][] = Array.from({ length: cols }, () => [])
    items.forEach((it, idx) => {
      arr[idx % cols].push(it)
    })
    return arr
  }, [items, cols])

  return (
    <View className="wf-list">
      <View className="wf-columns">
        {distributed.map((col, colIdx) => (
          <View key={colIdx} className="wf-column">
            {col.map((it) => (
              <View key={it.id} className={`wf-card wf-${it.type}`}>
                {it.type === 'poster' && (
                  <>
                    {it.image ? (
                      <Image className="wf-poster" src={it.image} mode="aspectFill" />
                    ) : (
                      <View className="wf-poster placeholder"></View>
                    )}
                    {it.title && <Text className="wf-title">{it.title}</Text>}
                  </>
                )}
                {it.type === 'profile_summary' && (
                  <>
                    {it.avatar ? (
                      <Image className="wf-avatar" src={it.avatar} mode="aspectFill" />
                    ) : (
                      <View className="wf-avatar placeholder"></View>
                    )}
                    <View className="wf-content">
                      {it.nickname && <Text className="wf-name">{it.nickname}</Text>}
                      {it.intro && <Text className="wf-intro">{it.intro}</Text>}
                    </View>
                  </>
                )}
                {it.type === 'todolist' && (
                  <>
                    {it.title && <Text className="wf-title">{it.title}</Text>}
                    <View className="wf-todos">
                      {(it.items || []).map((t, i) => (
                        <View key={i} className="wf-todo-item">
                          <View className="wf-dot"></View>
                          <Text className="wf-todo-text">{t}</Text>
                        </View>
                      ))}
                    </View>
                  </>
                )}
              </View>
            ))}
          </View>
        ))}
      </View>
      {loadingMore && <View className="wf-loading">加载更多...</View>}
      {!loadingMore && hasMore === false && items.length > 0 && (
        <View className="wf-no-more">没有更多了</View>
      )}
      {!items.length && <View className="wf-empty">暂无内容</View>}
    </View>
  )
}