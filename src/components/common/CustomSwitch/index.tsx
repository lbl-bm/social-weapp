/**
 * 自定义开关组件
 */
import React from 'react'
import { View } from '@tarojs/components'
import './index.scss'

type Props = {
  checked: boolean
  onChange: (checked: boolean) => void
  color?: string
}

export default function CustomSwitch({ checked, onChange, color = '#FF6B6B' }: Props) {
  return (
    <View 
      className={`custom-switch ${checked ? 'checked' : ''}`}
      style={{ backgroundColor: checked ? color : '#E5E5E5' }}
      onClick={() => onChange(!checked)}
    >
      <View className="custom-switch-circle" />
    </View>
  )
}
