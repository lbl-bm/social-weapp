import React from 'react'
import { View, Text, Input, Picker } from '@tarojs/components'
import type { WaterfallItem } from '@/components/WaterfallList'
import WaterfallList from '@/components/WaterfallList'
import WaterfallDrawer from '@/components/WaterfallDrawer'
import './DiscoverView.scss'

type Props = {
  wallItems: WaterfallItem[]
  loading: boolean
  refreshing: boolean
  loadingMore: boolean
  hasMore: boolean
  activeTab: 'Following' | 'For you' | 'Favorites'
  handleRefresh: () => void
  handleLoadMore: () => void
  handleTabChange: (tab: 'Following' | 'For you' | 'Favorites') => void
  q: string
  date: string
  scope: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all'
  handleChangeQuery: (v: string) => void
  handleSubmitQuery: () => void
  handleClearQuery: () => void
  handleSelectScope: (s: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all') => void
  handleShiftDate: (delta: number) => void
  handlePickDate: (ds: string) => void
  drawerOpen: boolean
  drawerState: 'half' | 'full'
  drawerItem?: any
  setDrawerState: (s: 'half' | 'full') => void
  closeDrawer: () => void
}

export default function DiscoverView({
  wallItems,
  loading,
  loadingMore,
  hasMore,
  q,
  date,
  scope,
  handleChangeQuery,
  handleSubmitQuery,
  handleClearQuery,
  handleSelectScope,
  handleShiftDate,
  handlePickDate,
  drawerOpen,
  drawerState,
  drawerItem,
  setDrawerState,
  closeDrawer,
}: Props) {
  return (
    <View className="discover-container">
      <View className="search-section">
        <View className="search-bar">
          <Picker mode="date" value={date} onChange={(e) => handlePickDate((e.detail as any).value)}>
            <View className="date-capsule">
              <Text className="date-text">{date}</Text>
            </View>
          </Picker>
          <Input
            className="search-input"
            value={q}
            placeholder="搜索心墙内容"
            placeholderStyle="color:#cccccc"
            onInput={(e) => handleChangeQuery(e.detail.value)}
            onConfirm={handleSubmitQuery}
          />
          {q ? (
            <View className="clear-btn" onClick={handleClearQuery}><Text>清除</Text></View>
          ) : null}
        </View>
        <View className="chips">
          {[
            { key: 'all', label: '全部' },
            { key: 'topic', label: '话题' },
            { key: 'todolist', label: 'todolist' },
            { key: 'poster', label: '墙纸' },
            { key: 'profile_summary', label: '画像卡片' },
            { key: 'campaign', label: '运营活动' },
          ].map((c) => (
            <View
              key={c.key}
              className={scope === (c.key as any) ? 'chip active' : 'chip'}
              onClick={() => handleSelectScope(c.key as any)}
            >
              <Text>{c.label}</Text>
            </View>
          ))}
        </View>
      </View>
      <View className="feed">
        {loading && wallItems.length === 0 ? (
          <View className="loading">加载中...</View>
        ) : wallItems.length === 0 ? (
          <View className="empty-state">
            <View className="empty-icon">📭</View>
            <View className="empty-title">暂无内容</View>
            <View className="empty-desc">下拉刷新试试吧</View>
          </View>
        ) : (
          <View>
            <WaterfallList items={wallItems} loadingMore={loadingMore} hasMore={hasMore} />
            <WaterfallDrawer open={drawerOpen} state={drawerState} item={drawerItem} onStateChange={setDrawerState} onClose={closeDrawer} />
          </View>
        )}
      </View>
    </View>
  )
}
