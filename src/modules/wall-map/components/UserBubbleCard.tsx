import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import type { UserMapDetail } from '@/modules/wall-map/types'
import CommentsPanel from '@/modules/discover/components/WaterfallDrawer/components/CommentsPanel'
import './UserBubbleCard.scss'

type Props = {
  data: UserMapDetail
  onCofit?: (id: string) => void
}

export default function UserBubbleCard({ data, onCofit }: Props) {
  const images = data.gallery || []

  return (
    <View className="user-bubble-card">
      {/* 头部：用户信息与发布时间 */}
      <View className="card-header">
        <View className="user-info">
          {data.avatar ? (
            <Image className="avatar" src={data.avatar} mode="aspectFill" />
          ) : (
            <View className="avatar placeholder" />
          )}
          <View className="info-right">
            <View className="nickname-row">
              <Text className="nickname">{data.nickname}</Text>
              {data.distanceText && <Text className="distance">{data.distanceText}</Text>}
            </View>
            <View className="meta-row">
              <Text className="time">{data.timeText}</Text>
              {data.locationText && <Text className="location">· {data.locationText}</Text>}
            </View>
          </View>
        </View>
      </View>

      {/* 内容区域 */}
      <View className="card-content">
        {/* 心情与文本 */}
        {data.moodText && <Text className="mood-tag">#{data.moodText}</Text>}
        <Text className="content-text">{data.content}</Text>

        {/* 图片展示：宫格布局 */}
        {images.length > 0 && (
          <View className={`image-grid grid-${Math.min(images.length, 3)}`}>
            {images.map((img, idx) => (
              <Image 
                key={img + idx} 
                className="grid-image" 
                src={img} 
                mode="aspectFill" 
                lazyLoad
              />
          ))}
        </View>
      )}
      </View>

      {/* 底部互动区（预留） */}
      <View className="card-footer">
        <View className="action-item" onClick={() => onCofit?.(data.id)}>
          <View className="icon like" />
          <Text className="count">{data.cofit || 0}</Text>
        </View>
        <View className="action-item">
          <View className="icon comment" />
          <Text className="count">评论</Text>
        </View>
      </View>

      <CommentsPanel targetId={data.id} />
    </View>
  )
}
