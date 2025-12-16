import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import './index.scss'

type Props = {
  id: string
  image?: string
  title?: string
  height?: number
  loading?: boolean
  authorAvatar?: string
  authorName?: string
  cofit?: number
  onCofit?: (id: string) => void
}

export default function PosterCard({ id, image, title, height = 280, loading = false, authorAvatar, authorName, cofit = 0, onCofit }: Props) {
  return (
    <>
      {image ? (
        <Image className={`wf-poster-img${loading ? ' wf-skeleton' : ''}`} src={image} mode="aspectFill" style={{ height: `${height}px` }} />
      ) : (
        <View className="wf-poster-img placeholder" style={{ height: `${height}px` }}></View>
      )}
      {title && <Text className="wf-poster-title">{title}</Text>}
      <View className="wf-author">
        <View className="wf-author-left">
          {authorAvatar ? <View className="wf-author-avatar" style={{ backgroundImage: `url(${authorAvatar})` }} /> : <View className="wf-author-avatar" />}
          {authorName && <Text className="wf-author-name">{authorName}</Text>}
        </View>
        <View className="wf-author-actions">
          <View className="wf-cofit-btn" onClick={(e) => {
            try {
              ;(e as any)?.stopPropagation?.()
            } catch {}
            onCofit?.(id || '')
          }}>
            <Text className="wf-cofit-text">合拍</Text>
          </View>
          <Text className="wf-cofit-count">{cofit}</Text>
        </View>
      </View>
    </>
  )
}
