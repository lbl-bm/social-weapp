// 消息提醒页的 ViewModel：负责页面状态、筛选与数据（使用本地mock）
import { useCallback, useEffect, useMemo, useState } from 'react'
import Taro, { useDidShow } from '@tarojs/taro'
import { fetchNotifications } from '../services/NotificationsService'
import { markNotificationsRead, batchDeleteNotifications } from '@/services/notification'
import type { NotificationItem } from '../types'
import { logger } from '@/utils'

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
  const [loading, setLoading] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [editMode, setEditMode] = useState(false)

  const reload = useCallback(async () => {
    try {
      setLoading(true)
      const resp = await fetchNotifications()
      setAllItems(resp.items || resp as any)
    } catch (error) {
      logger.error('Failed to fetch notifications:', error)
    } finally {
      setLoading(false)
    }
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

  // 全选/取消全选
  const handleToggleSelectAll = useCallback(() => {
    if (selectedIds.length === items.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(items.map(it => it.id))
    }
  }, [selectedIds.length, items])

  // 切换单个选择
  const handleToggleSelect = useCallback((id: string) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id)
      } else {
        return [...prev, id]
      }
    })
  }, [])

  // 标记全部已读
  const handleMarkAllRead = useCallback(async () => {
    try {
      await markNotificationsRead({ all: true })
      Taro.showToast({ title: '已全部标记为已读', icon: 'success' })
      reload()
    } catch (error) {
      logger.error('Failed to mark all read:', error)
      Taro.showToast({ title: '操作失败', icon: 'none' })
    }
  }, [reload])

  // 批量删除
  const handleBatchDelete = useCallback(async () => {
    if (selectedIds.length === 0) {
      Taro.showToast({ title: '请先选择要删除的消息', icon: 'none' })
      return
    }

    try {
      await Taro.showModal({
        title: '确认删除',
        content: `确定要删除选中的 ${selectedIds.length} 条消息吗？`,
      })

      await batchDeleteNotifications(selectedIds)
      Taro.showToast({ title: '删除成功', icon: 'success' })
      setSelectedIds([])
      setEditMode(false)
      reload()
    } catch (error: any) {
      if (error.errMsg?.includes('cancel')) return
      logger.error('Failed to batch delete:', error)
      Taro.showToast({ title: '删除失败', icon: 'none' })
    }
  }, [selectedIds, reload])

  // 点击通知跳转
  const handleNotificationClick = useCallback((item: NotificationItem) => {
    // 标记为已读
    markNotificationsRead({ ids: [item.id] }).catch(() => {})

    // 根据类型跳转到对应页面
    if (item.type === 'like_post' || item.type === 'comment_post') {
      // 跳转到帖子详情（通过打开抽屉的方式）
      // 这里需要在发现页实现，暂时只做toast提示
      Taro.showToast({ title: '跳转到帖子详情', icon: 'none' })
    } else if (item.type === 'like_comment') {
      Taro.showToast({ title: '跳转到评论详情', icon: 'none' })
    } else if (item.type === 'follow') {
      // 跳转到用户主页
      Taro.showToast({ title: '跳转到用户主页', icon: 'none' })
    }
  }, [])

  return {
    title,
    chipList,
    activeChip,
    setActiveChip,
    items,
    loading,
    editMode,
    setEditMode,
    selectedIds,
    handleToggleSelectAll,
    handleToggleSelect,
    handleMarkAllRead,
    handleBatchDelete,
    handleNotificationClick,
  }
}
