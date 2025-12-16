// 消息提醒页的 ViewModel：负责页面状态、筛选与数据（使用本地mock）
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDidShow } from '@tarojs/taro'
import { fetchNotifications } from '../services/NotificationsService'
import type { NotificationItem } from '../types'

export default function useNotificationsViewModel() {
  // 顶部标题
  const [title] = useState('消息')
  // 筛选chips
  const chipList = [
    { key: 'all', label: '全部' },
    { key: 'likes', label: '赞' },
    { key: 'comments', label: '评论' },
    { key: 'follows', label: '关注' },
  ] as const
  const [activeChip, setActiveChip] = useState<typeof chipList[number]['key']>('all')

  // 通知数据
  const [allItems, setAllItems] = useState<NotificationItem[]>([])

  const reload = useCallback(() => {
    fetchNotifications().then((next) => {
      setAllItems(next)
    })
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  useDidShow(() => {
    reload()
  })

  // 根据chip筛选
  const items = useMemo(() => {
    if (activeChip === 'all') return allItems
    if (activeChip === 'likes') return allItems.filter((it) => it.type === 'like_post' || it.type === 'like_comment')
    if (activeChip === 'comments') return allItems.filter((it) => it.type === 'comment_post')
    if (activeChip === 'follows') return allItems.filter((it) => it.type === 'follow')
    return allItems
  }, [activeChip, allItems])

  return {
    title,
    chipList,
    activeChip,
    setActiveChip,
    items,
  }
}
