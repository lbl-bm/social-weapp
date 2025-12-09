import React from 'react'
import { Textarea as TTextarea } from '@tarojs/components'
import './Textarea.scss'

type Props = {
  className?: string
  value: string
  placeholder?: string
  placeholderStyle?: string
  onInput: (v: string) => void
}

export default function Textarea({ className, value, placeholder, placeholderStyle, onInput }: Props) {
  return (
    <TTextarea
      className={`custom-textarea ${className || ''}`}
      value={value}
      placeholder={placeholder}
      placeholderStyle={placeholderStyle}
      onInput={(e) => {
        const val = (e as any)?.detail?.value ?? (e as any)?.target?.value ?? ''
        onInput(val)
      }}
    />
  )
}
