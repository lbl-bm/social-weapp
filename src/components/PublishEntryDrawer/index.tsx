/**
 * PublishEntryDrawer 组件入口
 * 负责连接 ViewModel 和 View
 */
import React from 'react'
import PublishEntryDrawerView from './layers/PublishEntryDrawerView'
import usePublishEntryDrawerViewModel from './hooks/usePublishEntryDrawerViewModel'
import type { PublishEntryDrawerProps } from './types'

export default function PublishEntryDrawer(props: PublishEntryDrawerProps) {
  const { state, reduceMotion = false, onClose } = props
  
  // 初始化 ViewModel
  const vm = usePublishEntryDrawerViewModel(props)
  
  // 渲染 View
  return (
    <PublishEntryDrawerView
      {...vm}
      state={state}
      reduceMotion={reduceMotion}
      onClose={onClose}
    />
  )
}

// 导出类型
export type { 
  PublishEntryDrawerProps, 
  PosterPayload, 
  MoodPayload,
  DrawerState 
} from './types'
