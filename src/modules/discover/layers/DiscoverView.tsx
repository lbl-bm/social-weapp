// 发现页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text } from '@tarojs/components'

type Props = {
  title: string
}

export default function DiscoverView({ title }: Props) {
  return (
    <View className="discover-container">
      {/* 顶部标题与占位说明 */}
      <View className="header">
        <Text className="header-title">{title}</Text>
        <Text className="header-subtitle">兴趣推荐流（占位）</Text>
      </View>

      {/* 内容占位区 */}
      <View className="content-placeholder">
        <Text>此处展示混合信息流，后续按 PRD 接入数据与交互</Text>
      </View>
    </View>
  )
}