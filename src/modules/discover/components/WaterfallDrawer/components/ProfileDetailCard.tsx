/**
 * ProfileDetailCard - Profile 详情卡片
 */
import React from 'react'
import { View, Text } from '@tarojs/components'
import '../styles/index.scss'

type Props = {
  avatar?: string
  nickname?: string
  intro?: string
  city?: string
  tags?: { id: string; weight: number }[]
  interests?: string[]
}

export default function ProfileDetailCard({ avatar, nickname, intro, city, tags = [], interests = [] }: Props) {
  return (
    <View className="wd-profile">
      {avatar ? (
        <View className="wd-profile-avatar" style={{ backgroundImage: `url(${avatar})` }} />
      ) : (
        <View className="wd-profile-avatar" />
      )}
      {nickname && <Text className="wd-profile-name">{nickname}</Text>}
      {!!city && <Text className="wd-profile-sub">{city}</Text>}
      {intro && <Text className="wd-profile-intro">{intro}</Text>}
      <View className="wd-tags">
        {(tags.length ? tags : interests.map((s) => ({ id: s, weight: 1 }))).slice(0, 6).map((t, i) => (
          <View key={`${t.id}-${i}`} className="wd-tag">
            <Text>{t.id}</Text>
            {!!(t as any).weight && <Text className="wd-tag-weight">×{(t as any).weight}</Text>}
          </View>
        ))}
      </View>
    </View>
  )
}
