/**
 * CalendarView - 日历主视图组件
 * 
 */
import React from 'react'
import { View, Text } from '@tarojs/components'
import PublishEntryDrawer from '@/components/PublishEntryDrawer'
import CalendarCell from '../components/CalendarCell'
import type { CalendarWallViewModel } from '../types'
import '../styles/index.scss'

type CalendarViewProps = CalendarWallViewModel & {
  /** 当前选中的日期 */
  currentDate: string
  /** 日期选择回调 */
  onPickDate: (date: string) => void
}

export default function CalendarView({
  expanded,
  days,
  monthLabel,
  todayStr,
  currentDate,
  toggle,
  prevRange,
  nextRange,
  onPickDate,
  drawerOpen,
  drawerState,
  closeDrawer,
  openDrawer,
  setDrawerState,
  handleSubmitPoster,
  handleSubmitMood,
}: CalendarViewProps) {
  return (
    <View className={`calendar-wall ${expanded ? 'expanded' : 'compact'}`}>
      {/* 头部 */}
      <View className="cw-header">
        <Text className="cw-title">{expanded ? monthLabel : '最近一周'}</Text>
        <View className="cw-actions">
          <View className="cw-publish" onClick={openDrawer}>
            <Text>发布今日</Text>
          </View>
        </View>
      </View>

      {/* 日历内容区 */}
      <View className={expanded ? 'cw-content' : 'cw-scroll'}>
        {!expanded && (
          <View className="cw-row">
            {days.map((d) => (
              <CalendarCell
                key={d}
                date={d}
                isSelected={d === currentDate}
                isWeekMode={true}
                onClick={onPickDate}
              />
            ))}
          </View>
        )}
        {expanded && (
          <View className="cw-grid">
            {days.map((d) => (
              <CalendarCell
                key={d}
                date={d}
                isSelected={d === currentDate}
                isWeekMode={false}
                onClick={onPickDate}
              />
            ))}
          </View>
        )}
      </View>

      {/* 底部操作区 */}
      <View className="cw-actions-bottom">
        <View className="cw-actions-left" />
        <View className="cw-actions-center">
          <View className="cw-range-btn" onClick={prevRange}>
            <Text>{'<'}</Text>
          </View>
          <View className="cw-range-btn" onClick={nextRange}>
            <Text>{'>'}</Text>
          </View>
        </View>
        <View className="cw-actions-right">
          <View className="cw-toggle" onClick={toggle}>
            <Text>{expanded ? '▲' : '▼'}</Text>
          </View>
        </View>
      </View>

      {/* 发布入口抽屉 */}
      <PublishEntryDrawer
        open={drawerOpen}
        state={drawerState}
        onStateChange={setDrawerState}
        onClose={closeDrawer}
        defaultDate={currentDate}
        onSubmitPoster={handleSubmitPoster}
        onSubmitMood={handleSubmitMood}
      />
    </View>
  )
}
