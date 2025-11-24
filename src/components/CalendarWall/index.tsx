import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text } from '@tarojs/components'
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
  const [startDate, setStartDate] = useState<string>(() => dayjs(currentDate).add(-6, 'day').format('YYYY-MM-DD'))
  const days = useMemo(() => {
    return expanded ? rangeMonth(currentDate) : rangeFromStart(7, startDate)
  }, [expanded, currentDate, startDate])

  const monthLabel = useMemo(() => {
    const base = expanded ? startDate : startOfMonthStr(currentDate)
    return dayjs(base).format('YYYY年M月')
  }, [expanded, startDate, currentDate])

  useEffect(() => {
    if (!expanded) {
      const end = dayjs(startDate).add(6, 'day').format('YYYY-MM-DD')
      if (currentDate < startDate || currentDate > end) {
        setStartDate(dayjs(currentDate).add(-6, 'day').format('YYYY-MM-DD'))
      }
    }
  }, [currentDate, expanded, startDate])

  const toggle = useCallback(() => {
    setExpanded((v) => !v)
    if (!expanded) {
      setStartDate(startOfMonthStr(currentDate))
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
      setStartDate(nextMonthStart)
    } else {
      setStartDate((s) => dayjs(s).add(7, 'day').format('YYYY-MM-DD'))
    }
  }, [expanded, startDate])

  

  return (
    <View className={`calendar-wall ${expanded ? 'expanded' : 'compact'}`}>
      <View className="cw-header">
        <Text className="cw-title">{expanded ? monthLabel : '最近一周'}</Text>
        <View className="cw-actions">
          <View className="cw-publish" onClick={onPublishToday}><Text>发布今日</Text></View>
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
    </View>
  )
}
