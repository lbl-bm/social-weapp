/**
 * CalendarWall 组件入口
 * 负责连接 ViewModel 和 View
 */
import React from 'react'
import CalendarView from './layers/CalendarView'
import useCalendarWallViewModel from './hooks/useCalendarWallViewModel'
import type { CalendarWallProps } from './types'

export default function CalendarWall(props: CalendarWallProps) {
  const { currentDate, onPickDate } = props
  
  // 1. 初始化 ViewModel
  const vm = useCalendarWallViewModel(props)
  
  // 2. 组装 ViewModel 和 View 所需的 Props
  return (
    <CalendarView
      {...vm}
      currentDate={currentDate}
      onPickDate={onPickDate}
    />
  )
}

// 导出类型供外部使用
export type { CalendarWallProps, TodoItem } from './types'
