import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text } from '@tarojs/components'
import './index.scss'

type TodoItem = { id: string; text: string; route?: string; date: string }

type Props = {
  currentDate: string
  loadItems: (date: string) => Promise<TodoItem[]>
  onPickDate: (date: string) => void
  onPublishToday: () => void
}

function rangeDays(count: number, endDate: string): string[] {
  const end = new Date(endDate)
  const arr: string[] = []
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(end)
    d.setDate(d.getDate() - i)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    arr.push(`${y}-${m}-${dd}`)
  }
  return arr
}

export default function CalendarWall({ currentDate, loadItems, onPickDate, onPublishToday }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [itemsMap, setItemsMap] = useState<Record<string, TodoItem[]>>({})
  const days = useMemo(() => rangeDays(expanded ? 30 : 7, currentDate), [expanded, currentDate])

  useEffect(() => {
    let mounted = true
    const missing = days.filter((d) => !itemsMap[d])
    if (!missing.length) return
    ;(async () => {
      const res = await Promise.all(missing.map((d) => loadItems(d).catch(() => [])))
      if (!mounted) return
      const next: Record<string, TodoItem[]> = { ...itemsMap }
      missing.forEach((d, idx) => {
        next[d] = res[idx]
      })
      setItemsMap(next)
    })()
    return () => {
      mounted = false
    }
  }, [days, itemsMap, loadItems])

  const toggle = useCallback(() => setExpanded((v) => !v), [])

  return (
    <View className={`calendar-wall ${expanded ? 'expanded' : 'compact'}`}>
      <View className="cw-header">
        <Text className="cw-title">{expanded ? '最近一月' : '最近一周'}</Text>
        <View className="cw-actions">
          <View className="cw-publish" onClick={onPublishToday}><Text>发布今日</Text></View>
          <View className="cw-toggle" onClick={toggle}><Text>{expanded ? '收起' : '展开'}</Text></View>
        </View>
      </View>
      <View className="cw-grid">
        {days.map((d) => {
          const items = itemsMap[d] || []
          return (
            <View key={d} className={`cw-cell ${d === currentDate ? 'today' : ''}`} onClick={() => onPickDate(d)}>
              <Text className="cw-date">{d.slice(5)}</Text>
              {items.slice(0, 2).map((it) => (
                <Text key={it.id} className="cw-item">{it.text}</Text>
              ))}
              {items.length > 2 && <Text className="cw-more">+{items.length - 2}</Text>}
            </View>
          )
        })}
      </View>
    </View>
  )
}