// Wall 的纯视图组件：空页面
import React from 'react'
import { View, Text } from '@tarojs/components'

export default function WallView() {
  return (
    <View className="container" style={{ padding: '20px', textAlign: 'center' }}>
      <Text style={{ fontSize: '16px', color: '#666' }}>墙纸页面</Text>
    </View>
  )
}