/**
 * CampaignDetailCard - Campaign 详情卡片
 */
import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import '../styles/index.scss'

type Props = {
  title?: string
  description?: string
  banner?: string
  body?: string[]
  tips?: string[]
  timeline?: { title: string; desc: string }[]
  ctaText?: string
}

export default function CampaignDetailCard({ 
  title, 
  description, 
  banner, 
  body = [], 
  tips = [], 
  timeline = [], 
  ctaText 
}: Props) {
  return (
    <View className="wd-campaign-card">
      <View className="wd-cover">
        {banner ? <Image className="wd-cover-img" src={banner} mode="aspectFill" /> : <View className="wd-cover-placeholder" />}
      </View>
      {title && <Text className="wd-title">{title}</Text>}
      {description && <Text className="wd-topic-desc">{description}</Text>}
      {ctaText && <View className="wd-campaign-cta"><Text>{ctaText}</Text></View>}

      {timeline.length > 0 && (
        <View className="wd-campaign-section">
          <Text className="wd-section-title">活动节点</Text>
          <View className="wd-timeline">
            {timeline.map((node) => (
              <View key={node.title} className="wd-timeline-item">
                <Text className="wd-timeline-title">{node.title}</Text>
                <Text className="wd-timeline-desc">{node.desc}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {body.length > 0 && (
        <View className="wd-campaign-section">
          <Text className="wd-section-title">活动详情</Text>
          {body.map((p, idx) => (
            <Text key={`${idx}-${p}`} className="wd-topic-desc">{p}</Text>
          ))}
        </View>
      )}

      {tips.length > 0 && (
        <View className="wd-campaign-section">
          <Text className="wd-section-title">提示</Text>
          <View className="wd-campaign-tips">
            {tips.map((tip) => (
              <Text key={tip} className="wd-campaign-tip">{tip}</Text>
            ))}
          </View>
        </View>
      )}
    </View>
  )
}
