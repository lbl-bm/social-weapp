// 消息提醒页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text, Button } from '@tarojs/components'
import NotificationCard from '../components/NotificationCard'
import type { NotificationItem } from '../types'
import './NotificationsView.scss'

type Chip = { key: 'all' | 'likes' | 'comments' | 'follows'; label: string }

type Props = {
  title: string
  chipList: readonly Chip[]
  activeChip: Chip['key']
  setActiveChip: (k: Chip['key']) => void
  items: NotificationItem[]
  loading: boolean
  editMode: boolean
  setEditMode: (mode: boolean) => void
  selectedIds: string[]
  handleToggleSelectAll: () => void
  handleToggleSelect: (id: string) => void
  handleMarkAllRead: () => void
  handleBatchDelete: () => void
  handleNotificationClick: (item: NotificationItem) => void
}

export default function NotificationsView({ 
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
}: Props) {
  const allSelected = items.length > 0 && selectedIds.length === items.length

  return (
    <View className="notifications-container">
      {/* 顶部标题与操作栏 */}
      <View className="notifications-header">
        <Text className="activity-head">{title}</Text>
        <View className="header-actions">
          {!editMode && (
            <>
              <Button className="action-btn" onClick={handleMarkAllRead}>
                全部已读
              </Button>
              <Button className="action-btn" onClick={() => setEditMode(true)}>
                管理
              </Button>
            </>
          )}
          {editMode && (
            <>
              <Button className="action-btn" onClick={handleToggleSelectAll}>
                {allSelected ? '取消全选' : '全选'}
              </Button>
              <Button className="action-btn danger" onClick={handleBatchDelete}>
                删除
              </Button>
              <Button className="action-btn" onClick={() => {
                setEditMode(false)
              }}>
                完成
              </Button>
            </>
          )}
        </View>
      </View>

      {/* 顶部筛选chips */}
      <View className="chips">
        {chipList.map((c) => (
          <View
            key={c.key}
            className={activeChip === c.key ? 'chip active' : 'chip'}
            onClick={(e) => {
              ;(e as any).stopPropagation?.()
              setActiveChip(c.key)
            }}
          >
            <Text>{c.label}</Text>
          </View>
        ))}
      </View>

      {/* 列表 */}
      {loading && items.length === 0 ? (
        <View className="loading-state">
          <Text>加载中...</Text>
        </View>
      ) : items.length === 0 ? (
        <View className="empty-state">
          <Text className="empty-icon">📭</Text>
          <Text className="empty-text">暂无消息</Text>
        </View>
      ) : (
        <View className="activity-list">
          {items.map((it) => (
            <NotificationCard 
              key={it.id} 
              item={it}
              editMode={editMode}
              selected={selectedIds.includes(it.id)}
              onToggleSelect={() => handleToggleSelect(it.id)}
              onClick={() => !editMode && handleNotificationClick(it)}
            />
          ))}
        </View>
      )}
    </View>
  )
}
