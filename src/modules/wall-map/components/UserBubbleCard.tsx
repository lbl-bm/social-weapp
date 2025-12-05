import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import type { UserMapDetail } from '@/modules/wall-map/services/WallMapService'

type Props = {
  data: UserMapDetail
}

export default function UserBubbleCard({ data }: Props) {
  const cover = data.gallery?.[0]
  const extra = data.gallery?.slice(1) ?? []

  return (
    <View className="wd-user-card">
      <View className="wd-cover">
        {cover ? <Image className="wd-cover-img" src={cover} mode="aspectFill" /> : <View className="wd-cover-placeholder" />}
      </View>
      <Text className="wd-title">{data.nickname}</Text>
      <Text className="wd-user-mood">{data.moodText}</Text>
      <Text className="wd-user-content">{data.content}</Text>

      {extra.length > 0 && (
        <View className="wd-gallery">
          {extra.map((img, idx) => (
            <Image key={img + idx} className="wd-gallery-img" src={img} mode="aspectFill" />
          ))}
        </View>
      )}

      <View className="wd-user-meta">
        <Text>{data.timeText}</Text>
        <Text>{data.locationText}</Text>
        <Text>{data.distanceText}</Text>
      </View>
    </View>
  )
}

