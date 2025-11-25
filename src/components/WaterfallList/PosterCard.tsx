import React from 'react'
import { View, Text, Image } from '@tarojs/components'

type Props = {
  image?: string
  title?: string
  height?: number
  loading?: boolean
  authorAvatar?: string
  authorName?: string
}

export default function PosterCard({ image, title, height = 280, loading = false, authorAvatar, authorName }: Props) {
  return (
    <>
      {image ? (
        <Image className={`wf-poster${loading ? ' wf-skeleton' : ''}`} src={image} mode="aspectFill" style={{ height: `${height}px` }} />
      ) : (
        <View className="wf-poster placeholder" style={{ height: `${height}px` }}></View>
      )}
      {title && <Text className="wf-title">{title}</Text>}
      <View className="wf-author">
        {authorAvatar ? <View className="wf-author-avatar" style={{ backgroundImage: `url(${authorAvatar})` }} /> : <View className="wf-author-avatar" />}
        {authorName && <Text className="wf-author-name">{authorName}</Text>}
      </View>
    </>
  )
}
