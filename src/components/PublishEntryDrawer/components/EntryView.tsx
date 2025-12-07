/**
 * EntryView - 发布入口选择视图
 */
import React from 'react'
import { View, Text } from '@tarojs/components'

type EntryViewProps = {
  onSelectPoster: () => void
  onSelectMood: () => void
}

export default function EntryView({ onSelectPoster, onSelectMood }: EntryViewProps) {
  return (
    <>
      <Text className="ped-title" style={{ fontSize: '24px' }}>选择发布类型</Text>
      <View className="ped-actions">
        <View className="ped-btn" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={onSelectPoster}>
          <Text style={{ fontSize: '18px' }}>贴墙纸</Text>
        </View>
        <View className="ped-btn" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={onSelectMood}>
          <Text style={{ fontSize: '18px' }}>心情动态</Text>
        </View>
      </View>
    </>
  )
}
