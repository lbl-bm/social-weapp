import React from 'react'
import { View, Text } from '@tarojs/components'
import type { TopicMapDetail } from '@/modules/wall-map/services/WallMapService'

type Props = {
  data: TopicMapDetail
}

export default function TopicBubbleCard({ data }: Props) {
  return (
    <View className="wd-topic-card">
      <Text className="wd-title">{data.topicName}</Text>
      <Text className="wd-topic-desc">{data.description}</Text>
      <View className="wd-topic-stat">参与墙纸 {data.posters}</View>
      <View className="wd-topic-comments">
        {data.comments.map((item) => (
          <View key={item.id} className="wd-comment">
            <View className="wd-comment-avatar" />
            <View className="wd-comment-texts">
              <Text className="wd-comment-name">{item.nickname}</Text>
              <Text className="wd-comment-body">{item.text}</Text>
              <Text className="wd-comment-time">{item.timeText}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

