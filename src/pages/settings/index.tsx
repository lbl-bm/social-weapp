import React from 'react'
import { View, Text } from '@tarojs/components'
import { withLayout } from '../layouts'

function SettingsPage() {
  return (
    <View className="settings-container" style={{ padding: '16px' }}>
      <Text style={{ fontSize: '18px' }}>设置</Text>
      <View style={{ marginTop: '12px', color: '#666' }}>
        <Text>此处预留个人资料、偏好与隐私设置入口</Text>
      </View>
    </View>
  )
}

export default withLayout(SettingsPage, { type: 'main', title: '设置', showBack: true })
