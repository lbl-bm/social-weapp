import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import './index.scss'

type Props = {
  title: string
  description: string
  banner?: string
  tag?: string
  ctaText?: string
  heat?: number
  reward?: string
}

export default function OperationCard({ title, description, banner, tag, ctaText, heat, reward }: Props) {
  return (
    <View className="wf-operation">
      {banner ? (
        <Image className="wf-operation-banner" src={banner} mode="aspectFill" />
      ) : (
        <View className="wf-operation-banner placeholder" />
      )}
      <View className="wf-operation-content">
        <View className="wf-operation-header">
          {tag && <Text className="wf-operation-tag">{tag}</Text>}
          {reward && <Text className="wf-operation-reward">{reward}</Text>}
        </View>
        <Text className="wf-operation-title">{title}</Text>
        <Text className="wf-operation-desc">{description}</Text>
        <View className="wf-operation-footer">
          {typeof heat === 'number' && (
            <Text className="wf-operation-heat">热度 {heat}</Text>
          )}
          {ctaText && <View className="wf-operation-cta"><Text>{ctaText}</Text></View>}
        </View>
      </View>
    </View>
  )
}

