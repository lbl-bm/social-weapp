import React from 'react'
import { View, Text } from '@tarojs/components'
import type { Topic } from '../types'

type Props = {
  topics: Topic[]
  onTopicClick: (topic: Topic) => void
}

export const RecommendedTopics: React.FC<Props> = ({ topics, onTopicClick }) => {
  if (topics.length === 0) return null

  return (
    <View className="section">
      <View className="section-header">
        <Text className="section-title">热门话题</Text>
      </View>
      <View className="topics-list">
        {topics.map((topic) => (
          <View
            key={topic.id}
            className="topic-item"
            onClick={() => onTopicClick(topic)}
          >
            <View className="topic-cover topic-cover-placeholder"></View>
            <View className="topic-content">
              <Text className="topic-name">{topic.name}</Text>
              {topic.description && (
                <Text className="topic-desc">{topic.description}</Text>
              )}
              <View className="topic-stats">
                {topic.postCount !== undefined && (
                  <Text className="topic-stat">{topic.postCount} 条动态</Text>
                )}
                {topic.followerCount !== undefined && (
                  <Text className="topic-stat">{topic.followerCount} 人关注</Text>
                )}
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
