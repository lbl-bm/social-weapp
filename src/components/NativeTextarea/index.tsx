/**
 * NativeTextarea - 原生文本域组件包装器
 * 使用原生小程序组件，完全绕过 Taro 的模板系统
 */
import { View } from '@tarojs/components'
import './index.scss'

// 声明原生组件类型
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'native-textarea': {
        value?: string
        placeholder?: string
        maxlength?: number
        onInput?: (e: { detail: { value: string } }) => void
      }
    }
  }
}

type Props = {
  value: string
  placeholder?: string
  maxlength?: number
  onInput: (value: string) => void
  className?: string
}

export default function NativeTextarea({ value, placeholder, maxlength = 200, onInput, className }: Props) {
  return (
    <View className={`native-textarea-wrapper ${className || ''}`}>
      <native-textarea
        value={value}
        placeholder={placeholder}
        maxlength={maxlength}
        onInput={(e) => onInput(e.detail.value)}
      />
    </View>
  )
}

