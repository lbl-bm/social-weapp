/**
 * PosterDetailCard - Poster 详情卡片
 */
import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import '../styles/index.scss'

type Props = {
  image?: string
  title?: string
  authorAvatar?: string
  authorName?: string
}

export default function PosterDetailCard({ image, title, authorAvatar, authorName }: Props) {
  return (
    <>
      <View className="drawer-detail-cover">
        {image ? (
          <Image className="drawer-detail-cover-img" src={image} mode="aspectFill" />
        ) : (
          <View className="drawer-detail-cover-placeholder" />
        )}
      </View>
      {title && <Text className="drawer-detail-title">{title}</Text>}
      <View className="drawer-detail-author">
        {authorAvatar ? (
          <View className="drawer-detail-author-avatar" style={{ backgroundImage: `url(${authorAvatar})` }} />
        ) : (
          <View className="drawer-detail-author-avatar" />
        )}
        {authorName && <Text className="drawer-detail-author-name">{authorName}</Text>}
      </View>
    </>
  )
}
