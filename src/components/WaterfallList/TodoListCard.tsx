import React from 'react'
import { View, Text } from '@tarojs/components'

type Props = {
  title?: string
  items?: string[]
}

export default function TodoListCard({ title, items = [] }: Props) {
  return (
    <>
      {title && <Text className="wf-title">{title}</Text>}
      <View className="wf-todos">
        {items.map((t, i) => (
          <View key={i} className="wf-todo-item">
            <View className="wf-dot"></View>
            <Text className="wf-todo-text">{t}</Text>
          </View>
        ))}
      </View>
    </>
  )
}