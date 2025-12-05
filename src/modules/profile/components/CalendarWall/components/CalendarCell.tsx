/**
 * CalendarCell - 日历单元格组件
 */
import React from 'react'
import { View, Text } from '@tarojs/components'
import dayjs from '@/utils/dayjs'

type CalendarCellProps = {
  /** 日期字符串 */
  date: string
  /** 是否为当前选中日期 */
  isSelected: boolean
  /** 是否为周视图模式 */
  isWeekMode?: boolean
  /** 点击回调 */
  onClick: (date: string) => void
}

export default function CalendarCell({ date, isSelected, isWeekMode, onClick }: CalendarCellProps) {
  const dateNum = dayjs(date).date()
  const cellClass = `cw-cell ${isWeekMode ? 'cw-week-cell' : ''} ${isSelected ? 'today' : ''}`

  return (
    <View className={cellClass} onClick={() => onClick(date)}>
      <Text className="cw-date">{dateNum}</Text>
    </View>
  )
}
