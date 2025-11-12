// 活动页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text } from '@tarojs/components'

type Props = {
  title: string
}

export default function ActivitiesView({ title }: Props) {
  return (
    <View className="activities-container">
      {/* 顶部标题与占位说明 */}
      <View className="header">
        <Text className="header-title">{title}</Text>
        <Text className="header-subtitle">活动与标签聚合（占位）</Text>
      </View>

      {/* 内容占位区 */}
      <View className="content-placeholder">
        <Text>此处展示运营活动位与 #标签 聚合，后续按 PRD 接入</Text>
      </View>
    </View>
  )
}