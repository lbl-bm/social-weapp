import React from 'react'
import { View, Text } from '@tarojs/components'
import Toggle from '@/components/common/Toggle'

type Props = {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}

export const SwitchItem: React.FC<Props> = ({ label, checked, onChange }) => {
  return (
    <View className="item">
      <Text className="label">{label}</Text>
      <Toggle checked={checked} onChange={onChange} />
    </View>
  )
}
