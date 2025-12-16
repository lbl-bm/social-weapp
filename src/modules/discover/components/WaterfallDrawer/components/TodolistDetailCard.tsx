/**
 * TodolistDetailCard - TodoList 详情卡片
 */
import React, { useMemo } from 'react'
import { View, Text } from '@tarojs/components'
import type { Todo } from '../types'
import CommentsPanel from './CommentsPanel'
import '../styles/index.scss'

type Props = {
  id: string
  title?: string
  items?: Todo[]
  authorAvatar?: string
  authorName?: string
}

export default function TodolistDetailCard({ id, title, items = [], authorAvatar, authorName }: Props) {
  const totalCofit = useMemo(() => items.reduce((sum, it) => sum + (it.cofit || 0), 0), [items])
  
  return (
    <>
      {title && <Text className="wd-title">{title}</Text>}
      <View className="wd-todos">
        {items.map((it) => (
          <View key={it.id} className="wd-todo-item">
            <View className="wd-todo-main">
              <Text className="wd-todo-text">{it.text}</Text>
              {!!it.route && <Text className="wd-route">{it.route}</Text>}
            </View>
          </View>
        ))}
      </View>
      <View className="wd-author">
        <View className="wd-author-left">
          {authorAvatar ? (
            <View className="wd-author-avatar" style={{ backgroundImage: `url(${authorAvatar})` }} />
          ) : (
            <View className="wd-author-avatar" />
          )}
          {authorName && <Text className="wd-author-name">{authorName}</Text>}
        </View>
        <View className="wd-author-actions">
          <Text className="wd-cofit-count">{totalCofit}</Text>
        </View>
      </View>

      <CommentsPanel targetId={id} />
    </>
  )
}
