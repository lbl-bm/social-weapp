import React from 'react'
import { View, Text } from '@tarojs/components'
import type { TopicMapDetail } from '@/modules/wall-map/types'
import CommentsPanel from '@/modules/discover/components/WaterfallDrawer/components/CommentsPanel'
import './TopicBubbleCard.scss'

type Props = {
  data: TopicMapDetail
  onCofit?: (id: string) => void
}

export default function TopicBubbleCard({ data, onCofit }: Props) {
  return (
    <View className="topic-bubble-card">
      <View className="topic-header">
        <View className="topic-icon">
          <Text className="hash">#</Text>
        </View>
        <View className="topic-info">
          <Text className="topic-name">{data.topicName}</Text>
          <Text className="topic-stat">{data.posters} 人参与 · 刚刚活跃</Text>
        </View>
        <View className="join-btn">
          <Text>参与</Text>
        </View>
      </View>

      <Text className="topic-desc">{data.description}</Text>

      {data.comments.length > 0 && (
        <View className="comments-section">
          <Text className="section-title">精选动态</Text>
        {data.comments.map((item) => (
            <View key={item.id} className="comment-item">
              <View className="comment-avatar" />
              <View className="comment-content">
                <View className="comment-header">
                  <Text className="comment-name">{item.nickname}</Text>
                  <Text className="comment-time">{item.timeText}</Text>
                </View>
                <Text className="comment-text">{item.text}</Text>
            </View>
          </View>
        ))}
      </View>
      )}

      <View className="topic-actions">
        <View className="topic-action" onClick={() => onCofit?.(data.id)}>
          <Text>合拍</Text>
          <Text className="count">{data.cofit || 0}</Text>
        </View>
        <View className="topic-action">
          <Text>评论</Text>
        </View>
      </View>

      <CommentsPanel targetId={data.id} />
    </View>
  )
}
