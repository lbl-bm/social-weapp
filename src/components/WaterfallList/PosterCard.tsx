import React from 'react'
import { View, Text, Image } from '@tarojs/components'

type Props = {
  image?: string
  title?: string
  height?: number
  loading?: boolean
}

export default function PosterCard({ image, title, height = 280, loading = false }: Props) {
  return (
    <>
      {image ? (
        <Image className={`wf-poster${loading ? ' wf-skeleton' : ''}`} src={image} mode="aspectFill" style={{ height: `${height}px` }} />
      ) : (
        <View className="wf-poster placeholder" style={{ height: `${height}px` }}></View>
      )}
      {title && <Text className="wf-title">{title}</Text>}
    </>
  )
}