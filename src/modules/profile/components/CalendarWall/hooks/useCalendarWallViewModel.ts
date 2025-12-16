/**
 * CalendarWall 的 ViewModel 层
 * 负责管理日历组件的状态和交互逻辑
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import dayjs from '@/utils/dayjs'
import type { CalendarWallProps, CalendarWallViewModel } from '../types'
import { 
  rangeFromStart, 
  rangeMonth, 
  startOfMonthStr, 
  startOfWeekStr,
  formatMonthLabel 
} from '../services/CalendarService'

export default function useCalendarWallViewModel(props: CalendarWallProps): CalendarWallViewModel {
  const { currentDate, onPublish } = props

  // UI 状态
  const [expanded, setExpanded] = useState(false)
  const [startDate, setStartDate] = useState<string>(() => startOfWeekStr(currentDate))
  
  // 计算今日相关数据
  const todayStr = useMemo(() => dayjs().format('YYYY-MM-DD'), [])
  const todayWeekStart = useMemo(() => startOfWeekStr(todayStr), [todayStr])
  
  // 用于监听 currentDate 变化
  const prevCurrentDateRef = useRef(currentDate)

  // 计算显示的日期列表
  const days = useMemo(() => {
    if (expanded) {
      // 月视图：显示整月日期（从月初开始）
      const allDays = rangeMonth(startDate)
      return allDays.filter((d) => d <= todayStr)
    } else {
      // 周视图：显示7天（从周一开始）
      return rangeFromStart(7, startDate).filter((d) => d <= todayStr)
    }
  }, [expanded, startDate, todayStr])

  // 计算月份标签
  const monthLabel = useMemo(() => {
    const base = expanded ? startDate : startOfMonthStr(currentDate)
    return formatMonthLabel(base)
  }, [expanded, startDate, currentDate])

  // 监听 currentDate 变化，自动调整 startDate
  useEffect(() => {
    if (prevCurrentDateRef.current === currentDate) return
    prevCurrentDateRef.current = currentDate
    setStartDate(expanded ? startOfMonthStr(currentDate) : startOfWeekStr(currentDate))
  }, [currentDate, expanded])

  // 切换展开/收起
  const toggle = useCallback(() => {
    setExpanded((prev) => !prev)
  }, [])

  // 当展开状态变化时，自动调整 startDate
  const prevExpandedRef = useRef(expanded)
  useEffect(() => {
    if (prevExpandedRef.current === expanded) return
    prevExpandedRef.current = expanded
    
    if (expanded) {
      // 展开时设置为月初
      setStartDate(startOfMonthStr(currentDate))
    } else {
      // 收起时设置为周一
      setStartDate(startOfWeekStr(currentDate))
    }
  }, [expanded, currentDate])

  // 切换到上一个时间范围
  const prevRange = useCallback(() => {
    if (expanded) {
      const prevMonthStart = dayjs(startDate).add(-1, 'month').startOf('month').format('YYYY-MM-DD')
      setStartDate(prevMonthStart)
    } else {
      setStartDate((s) => dayjs(s).add(-7, 'day').format('YYYY-MM-DD'))
    }
  }, [expanded, startDate])

  // 切换到下一个时间范围
  const nextRange = useCallback(() => {
    if (expanded) {
      const nextMonthStart = dayjs(startDate).add(1, 'month').startOf('month').format('YYYY-MM-DD')
      const currentMonthStart = dayjs(todayStr).startOf('month').format('YYYY-MM-DD')
      if (nextMonthStart > currentMonthStart) return
      setStartDate(nextMonthStart)
    } else {
      const candidate = dayjs(startDate).add(7, 'day').format('YYYY-MM-DD')
      if (candidate > todayWeekStart) return
      setStartDate(candidate)
    }
  }, [expanded, startDate, todayStr, todayWeekStart])

  // 发布模态框状态
  const [modalOpen, setModalOpen] = useState(false)
  const [modalType, setModalType] = useState<'poster' | 'mood' | 'todo'>('poster')
  const [submitting, setSubmitting] = useState(false)

  const closeModal = useCallback(() => {
    setModalOpen(false)
  }, [])

  const openPublishModal = useCallback((type: 'poster' | 'mood' | 'todo') => {
    setModalType(type)
    setModalOpen(true)
  }, [])

  const handleSubmit = useCallback(async (payload: any) => {
    if (!onPublish) {
    console.log('发布数据:', modalType, payload)
    setModalOpen(false)
      return
    }
    
    setSubmitting(true)
    try {
      await onPublish(modalType, payload)
      setModalOpen(false)
    } catch (error) {
      console.error('发布失败:', error)
    } finally {
      setSubmitting(false)
    }
  }, [modalType, onPublish])

  return {
    expanded,
    days,
    monthLabel,
    todayStr,
    toggle,
    prevRange,
    nextRange,
    modalOpen,
    modalType,
    closeModal,
    openPublishModal,
    handleSubmit,
    submitting,
  }
}
