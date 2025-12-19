/**
 * 画像完成度组件入口
 * 连接 ViewModel 和 View
 */

import React from 'react'
import ProfileCompletionView from './layers/ProfileCompletionView'
import useProfileCompletionViewModel from './hooks/useProfileCompletionViewModel'
import type { ProfileCompletionProps } from './types'
import './styles/index.scss'

export default function ProfileCompletion(props: ProfileCompletionProps) {
  const { onManageTags } = props
  
  // 初始化 ViewModel
  const vm = useProfileCompletionViewModel(props)
  
  // 组装 ViewModel 和 View
  return (
    <ProfileCompletionView
      {...vm}
      onManageTags={onManageTags}
    />
  )
}

// 导出类型
export type { ProfileCompletionProps } from './types'
