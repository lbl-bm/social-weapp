/**
 * CalendarView - 日历主视图组件
 * 
 */
import React, { useState } from 'react'
import { View, Text } from '@tarojs/components'
import UnifiedEditModal from '@/components/UnifiedEditModal'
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
  modalOpen,
  modalType,
  closeModal,
  openPublishModal,
  handleSubmit,
}: CalendarViewProps) {
  // 发布类型选择模态框
  const [typeSelectOpen, setTypeSelectOpen] = useState(false)
  return (
    <View className={`calendar-wall ${expanded ? 'expanded' : 'compact'}`}>
      {/* 头部 */}
      <View className="cw-header">
        <Text className="cw-title">{expanded ? monthLabel : '最近一周'}</Text>
        <View className="cw-actions">
          <View className="cw-publish" onClick={() => setTypeSelectOpen(true)}>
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

      {/* 类型选择模态框 */}
      {typeSelectOpen && (
        <View className="type-select-modal" catchMove>
          <View className="tsm-mask" onClick={() => setTypeSelectOpen(false)} catchMove />
          <View className="tsm-content" catchMove>
            <View className="tsm-header">
              <Text className="tsm-title">选择发布类型</Text>
              <View className="tsm-close" onClick={() => setTypeSelectOpen(false)}>
                <Text>×</Text>
              </View>
            </View>
            <View className="tsm-options">
              <View 
                className="tsm-option"
                onClick={() => {
                  setTypeSelectOpen(false)
                  openPublishModal('poster')
                }}
              >
                <Text className="tsm-option-text">贴墙纸</Text>
              </View>
              <View 
                className="tsm-option"
                onClick={() => {
                  setTypeSelectOpen(false)
                  openPublishModal('mood')
                }}
              >
                <Text className="tsm-option-text">心情动态</Text>
              </View>
              <View 
                className="tsm-option"
                onClick={() => {
                  setTypeSelectOpen(false)
                  openPublishModal('todo')
                }}
              >
                <Text className="tsm-option-text">待办事项</Text>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* 统一编辑模态框 */}
      <UnifiedEditModal
        open={modalOpen}
        type={modalType}
        mode="create"
        data={null}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </View>
  )
}
