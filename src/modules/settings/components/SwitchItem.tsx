import React from 'react'
import { View, Text } from '@tarojs/components'

type Props = {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}

export const SwitchItem: React.FC<Props> = ({ label, checked, onChange }) => {
  return (
    <View className="item">
      <Text className="label">{label}</Text>
      <View className={checked ? 'toggle on' : 'toggle'} onClick={() => onChange(!checked)}>
        <View className="knob" />
      </View>
    </View>
  )
}
