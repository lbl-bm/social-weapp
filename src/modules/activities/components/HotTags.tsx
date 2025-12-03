import React from 'react'
import { View, Text } from '@tarojs/components'
import type { TagItem } from '../types'

type Props = {
  tags: TagItem[]
  onTagClick: (tag: TagItem) => void
}

export const HotTags: React.FC<Props> = ({ tags, onTagClick }) => {
  if (tags.length === 0) return null

  const firstRowTags = tags.filter((_, index) => index % 2 === 0)
  const secondRowTags = tags.filter((_, index) => index % 2 === 1)

  return (
    <View className="section">
      <View className="section-header">
        <Text className="section-title">热门标签</Text>
      </View>
      <View className="tags-wrapper">
        <View className="tag-row">
          <View className="tags-container">
            {firstRowTags.map((tag) => (
              <View
                key={tag.id}
                className="tag-item"
                onClick={() => onTagClick(tag)}
              >
                <Text className="tag-name">{tag.name}</Text>
              </View>
            ))}
          </View>
        </View>
        <View className="tag-row">
          <View className="tags-container">
            {secondRowTags.map((tag) => (
              <View
                key={tag.id}
                className="tag-item"
                onClick={() => onTagClick(tag)}
              >
                <Text className="tag-name">{tag.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  )
}
