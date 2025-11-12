// 我的页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text } from '@tarojs/components'

type Props = {
  title: string
}

export default function ProfileView({ title }: Props) {
  return (
    <View className="profile-container">
      {/* 顶部标题与占位说明 */}
      <View className="header">
        <Text className="header-title">{title}</Text>
        <Text className="header-subtitle">个人主页与设置（占位）</Text>
      </View>

      {/* 内容占位区 */}
      <View className="content-placeholder">
        <Text>此处展示用户资料与偏好设置入口，后续按 PRD 接入</Text>
      </View>
    </View>
  )
}