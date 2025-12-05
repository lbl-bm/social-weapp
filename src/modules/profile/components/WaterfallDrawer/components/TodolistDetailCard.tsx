/**
 * TodolistDetailCard - TodoList 详情卡片
 */
import React, { useMemo } from 'react'
import { View, Text } from '@tarojs/components'
import type { Todo } from '../types'
import '../styles/index.scss'

type Props = {
  title?: string
  items?: Todo[]
  authorAvatar?: string
  authorName?: string
}

export default function TodolistDetailCard({ title, items = [], authorAvatar, authorName }: Props) {
  const totalCofit = useMemo(() => items.reduce((sum, it) => sum + (it.cofit || 0), 0), [items])
  
  return (
    <>
      {title && <Text className="drawer-detail-title">{title}</Text>}
      <View className="drawer-detail-todos">
        {items.map((it) => (
          <View key={it.id} className="drawer-detail-todo-item">
            <View className="drawer-detail-todo-main">
              <Text className="drawer-detail-todo-text">{it.text}</Text>
              {!!it.route && <Text className="drawer-detail-route">{it.route}</Text>}
            </View>
          </View>
        ))}
      </View>
      <View className="drawer-detail-author">
        <View className="drawer-detail-author-left">
          {authorAvatar ? (
            <View className="drawer-detail-author-avatar" style={{ backgroundImage: `url(${authorAvatar})` }} />
          ) : (
            <View className="drawer-detail-author-avatar" />
          )}
          {authorName && <Text className="drawer-detail-author-name">{authorName}</Text>}
        </View>
        <View className="drawer-detail-author-actions">
          <Text className="drawer-detail-cofit-count">{totalCofit}</Text>
        </View>
      </View>
    </>
  )
}
