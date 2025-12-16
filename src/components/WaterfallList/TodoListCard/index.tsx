import React from 'react'
import { View, Text } from '@tarojs/components'
import './index.scss'

type Todo = { id: string; text: string; cofit?: number; route?: string }

type Props = {
  title?: string
  items?: Todo[]
  onCofit?: (id: string) => void
  authorAvatar?: string
  authorName?: string
}

export default function TodoListCard({ title, items = [], onCofit, authorAvatar, authorName }: Props) {
  const totalCofit = items.reduce((sum, it) => sum + (it.cofit || 0), 0)
  return (
    <>
      {title && <Text className="wf-todo-title">{title}</Text>}
      <View className="wf-todos">
        {items.map((it) => (
          <View key={it.id} className="wf-todo-item">
            <View className="wf-todo-main">
              <Text className="wf-todo-text">{it.text}</Text>
              {!!it.route && <Text className="wf-route">{it.route}</Text>}
            </View>
          </View>
        ))}
      </View>
      <View className="wf-author">
        <View className="wf-author-left">
          {authorAvatar ? <View className="wf-author-avatar" style={{ backgroundImage: `url(${authorAvatar})` }} /> : <View className="wf-author-avatar" />}
          {authorName && <Text className="wf-author-name">{authorName}</Text>}
        </View>
        <View className="wf-author-actions">
          <View className="wf-cofit-btn" onClick={(e) => {
            try {
              ;(e as any)?.stopPropagation?.()
            } catch {}
            onCofit?.(items[0]?.id || '')
          }}>
            <Text className="wf-cofit-text">合拍</Text>
          </View>
          <Text className="wf-cofit-count">{totalCofit}</Text>
        </View>
      </View>
    </>
  )
}

