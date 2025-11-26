import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import './index.scss'

type Props = {
  avatar?: string
  nickname?: string
  intro?: string
}

export default function ProfileSummaryCard({ avatar, nickname, intro }: Props) {
  return (
    <>
      {avatar ? (
        <Image className="wf-avatar" src={avatar} mode="aspectFill" />
      ) : (
        <View className="wf-avatar placeholder"></View>
      )}
      <View className="wf-content">
        {nickname && <Text className="wf-name">{nickname}</Text>}
        {intro && <Text className="wf-intro">{intro}</Text>}
      </View>
    </>
  )
}

