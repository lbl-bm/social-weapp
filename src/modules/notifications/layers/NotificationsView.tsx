// 消息提醒页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text } from '@tarojs/components'

type Props = {
  title: string
}

export default function NotificationsView({ title }: Props) {
  return (
    <View className="notifications-container">
      {/* 顶部标题与占位说明 */}
      <View className="header">
        <Text className="header-title">{title}</Text>
        <Text className="header-subtitle">轻互动提醒（占位）</Text>
      </View>

      {/* 内容占位区 */}
      <View className="content-placeholder">
        <Text>此处展示点赞、评论、互相喜欢与话题订阅的提醒列表</Text>
      </View>
    </View>
  )
}