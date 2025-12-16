/**
 * Toggle - 通用切换开关组件
 * 自定义实现，不使用原生 Switch，避免层级问题
 */
import React from 'react'
import { View } from '@tarojs/components'
import './index.scss'

type Props = {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  className?: string
}

export default function Toggle({ checked, onChange, disabled = false, className = '' }: Props) {
  const handleClick = () => {
    if (!disabled) {
      onChange(!checked)
    }
  }

  return (
    <View
      className={`custom-toggle ${checked ? 'on' : ''} ${disabled ? 'disabled' : ''} ${className}`}
      onClick={handleClick}
    >
      <View className="custom-toggle-knob" />
    </View>
  )
}

