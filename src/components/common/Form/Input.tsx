import React from 'react'
import { Input as TInput } from '@tarojs/components'
import './Input.scss'

type Props = {
  className?: string
  value: string
  placeholder?: string
  placeholderStyle?: string
  onInput: (v: string) => void
}

export default function Input({ className, value, placeholder, placeholderStyle, onInput }: Props) {
  return (
    <TInput
      className={`custom-input ${className || ''}`}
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
