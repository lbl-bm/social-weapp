// 消息提醒页的 ViewModel：负责页面状态、筛选与数据（使用本地mock）
import { useEffect, useMemo, useState } from 'react'
import { fetchNotifications } from '../services/NotificationsService'

// 通知项类型定义（仅用于前端展示）
type NotifyItem = {
  id: string
  user: string
  avatar?: string
  timeText: string
  type: 'follow' | 'like_post' | 'like_comment' | 'save_post' | 'comment_post' | 'share_post'
  actionText: string
  quoteText?: string
  thumb?: string
  alt?: boolean
}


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
  const [allItems, setAllItems] = useState<NotifyItem[]>([])
  useEffect(() => {
    let mounted = true
    fetchNotifications().then((items) => { if (mounted) setAllItems(items) })
    return () => { mounted = false }
  }, [])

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
