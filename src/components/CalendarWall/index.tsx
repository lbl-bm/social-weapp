import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, Text } from '@tarojs/components'
import PublishEntryDrawer from '@/components/PublishEntryDrawer'
import dayjs from '@/utils/dayjs'
import './index.scss'

type TodoItem = { id: string; text: string; route?: string; date: string }

type Props = {
  currentDate: string
  loadItems: (date: string) => Promise<TodoItem[]>
  onPickDate: (date: string) => void
  onPublishToday: () => void
}

function rangeFromStart(count: number, startDate: string): string[] {
  const arr: string[] = []
  for (let i = 0; i < count; i++) {
    arr.push(dayjs(startDate).add(i, 'day').format('YYYY-MM-DD'))
  }
  return arr
}

function startOfMonthStr(date: string): string {
  return dayjs(date).startOf('month').format('YYYY-MM-DD')
}

function startOfWeekStr(date: string): string {
  const d = typeof date === 'string' ? new Date(date) : new Date()
  const wd = d.getDay() // 0=周日, 1=周一 ...
  const offset = wd === 0 ? -6 : 1 - wd // 以周一为一周开始
  const monday = new Date(d)
  monday.setDate(d.getDate() + offset)
  return dayjs(monday).format('YYYY-MM-DD')
}

function rangeMonth(date: string): string[] {
  const start = dayjs(date).startOf('month')
  const firstMonth = start.format('M')
  const arr: string[] = []
  let i = 0
  while (true) {
    const cur = start.add(i, 'day')
    if (cur.format('M') !== firstMonth) break
    arr.push(cur.format('YYYY-MM-DD'))
    i += 1
  }
  return arr
}

export default function CalendarWall({ currentDate, loadItems, onPickDate, onPublishToday }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [startDate, setStartDate] = useState<string>(() => startOfWeekStr(currentDate))
  const todayStr = useMemo(() => dayjs().format('YYYY-MM-DD'), [])
  const todayWeekStart = useMemo(() => startOfWeekStr(todayStr), [todayStr])
  const prevCurrentDateRef = useRef(currentDate)
  const rawDays = useMemo(() => {
    return expanded ? rangeMonth(startDate) : rangeFromStart(7, startDate)
  }, [expanded, startDate])
  const days = useMemo(() => rawDays.filter((d) => d <= todayStr), [rawDays, todayStr])

  const monthLabel = useMemo(() => {
    const base = expanded ? startDate : startOfMonthStr(currentDate)
    return dayjs(base).format('YYYY年M月')
  }, [expanded, startDate, currentDate])

  useEffect(() => {
    if (prevCurrentDateRef.current === currentDate) return
    prevCurrentDateRef.current = currentDate
    setStartDate(expanded ? startOfMonthStr(currentDate) : startOfWeekStr(currentDate))
  }, [currentDate, expanded])

  const toggle = useCallback(() => {
    if (!expanded) {
      setExpanded(true)
      setStartDate(startOfMonthStr(currentDate))
    } else {
      setExpanded(false)
      setStartDate(startOfWeekStr(currentDate))
    }
  }, [expanded, currentDate])

  const prevRange = useCallback(() => {
    if (expanded) {
      const prevMonthStart = dayjs(startDate).add(-1, 'month').startOf('month').format('YYYY-MM-DD')
      setStartDate(prevMonthStart)
    } else {
      setStartDate((s) => dayjs(s).add(-7, 'day').format('YYYY-MM-DD'))
    }
  }, [expanded, startDate])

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

  // 发布入口抽屉状态
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerState, setDrawerState] = useState<'half' | 'full'>('half')
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])
  const openDrawer = useCallback(() => {
    try { onPublishToday?.() } catch {}
    setDrawerOpen(true)
  }, [onPublishToday])
  const handleSubmitPoster = useCallback((payload: any) => {
    // 发布贴墙纸：此处仅关闭抽屉，实际发布由上层接入
    setDrawerOpen(false)
  }, [])
  const handleSubmitMood = useCallback((payload: any) => {
    // 发布心情动态：此处仅关闭抽屉，实际发布由上层接入
    setDrawerOpen(false)
  }, [])

  return (
    <View className={`calendar-wall ${expanded ? 'expanded' : 'compact'}`}>
      <View className="cw-header">
        <Text className="cw-title">{expanded ? monthLabel : '最近一周'}</Text>
        <View className="cw-actions">
          <View className="cw-publish" onClick={openDrawer}><Text>发布今日</Text></View>
        </View>
      </View>
      <View className={expanded ? 'cw-content' : 'cw-scroll'}>
        {!expanded && (
          <View className="cw-row">
            {days.map((d) => (
              <View key={d} className={`cw-week-cell cw-cell ${d === currentDate ? 'today' : ''}`} onClick={() => onPickDate(d)}>
                <Text className="cw-date">{dayjs(d).date()}</Text>
              </View>
            ))}
          </View>
        )}
        {expanded && (
          <View className="cw-grid">
            {days.map((d) => (
              <View key={d} className={`cw-cell ${d === currentDate ? 'today' : ''}`} onClick={() => onPickDate(d)}>
                <Text className="cw-date">{dayjs(d).date()}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
      <View className="cw-actions-bottom">
        <View className="cw-actions-left" />
        <View className="cw-actions-center">
          <View className="cw-range-btn" onClick={prevRange}><Text>{'<'}</Text></View>
          <View className="cw-range-btn" onClick={nextRange}><Text>{'>'}</Text></View>
        </View>
        <View className="cw-actions-right">
          <View className="cw-toggle" onClick={toggle}><Text>{expanded ? '▲' : '▼'}</Text></View>
        </View>
      </View>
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
