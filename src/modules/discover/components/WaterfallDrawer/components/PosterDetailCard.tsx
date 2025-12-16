/**
 * PosterDetailCard - Poster 详情卡片
 */
import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import CommentsPanel from './CommentsPanel'
import '../styles/index.scss'

type Props = {
  id: string
  image?: string
  title?: string
  authorAvatar?: string
  authorName?: string
}

export default function PosterDetailCard({ id, image, title, authorAvatar, authorName }: Props) {
  return (
    <>
      <View className="wd-cover">
        {image ? (
          <Image className="wd-cover-img" src={image} mode="aspectFill" />
        ) : (
          <View className="wd-cover-placeholder" />
        )}
      </View>
      {title && <Text className="wd-title">{title}</Text>}
      <View className="wd-author">
        {authorAvatar ? (
          <View className="wd-author-avatar" style={{ backgroundImage: `url(${authorAvatar})` }} />
        ) : (
          <View className="wd-author-avatar" />
        )}
        {authorName && <Text className="wd-author-name">{authorName}</Text>}
      </View>

      <CommentsPanel targetId={id} />
    </>
  )
}
