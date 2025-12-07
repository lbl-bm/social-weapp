/**
 * 自定义文本域组件 - 完全参照 Input 组件实现
 */
import React from 'react'
import { Textarea as TTextarea } from '@tarojs/components'
import './index.scss'

type Props = {
  value: string
  placeholder?: string
  onInput: (v: string) => void
  className?: string
  placeholderStyle?: string
}

export default function CustomTextarea({ 
  value, 
  placeholder = '', 
  onInput, 
  className = '',
  placeholderStyle = 'color:#cccccc'
}: Props) {
  return (
    <TTextarea
      className={`custom-textarea-input ${className}`}
      value={value}
      placeholder={placeholder}
      placeholderStyle={placeholderStyle}
      onInput={(e) => onInput(e.detail.value)}
    />
  )
}
