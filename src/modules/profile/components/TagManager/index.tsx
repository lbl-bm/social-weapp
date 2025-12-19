/**
 * 标签管理组件入口
 * 连接 ViewModel 和 View
 */

import React from 'react'
import TagManagerView from './layers/TagManagerView'
import useTagManagerViewModel from './hooks/useTagManagerViewModel'
import type { TagManagerProps } from './types'
import './styles/index.scss'

export default function TagManager(props: TagManagerProps) {
  const { userTags } = props
  
  // 初始化 ViewModel
  const vm = useTagManagerViewModel(props)
  
  // 组装 ViewModel 和 View
  return (
    <TagManagerView
      {...vm}
      userTags={userTags}
    />
  )
}

// 导出类型
export type { TagManagerProps } from './types'
