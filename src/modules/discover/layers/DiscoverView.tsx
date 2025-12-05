import React from 'react'
import { View } from '@tarojs/components'
import type { WaterfallItem } from '@/components/WaterfallList'
import WaterfallList from '@/components/WaterfallList'
import WaterfallDrawer from '../components/WaterfallDrawer'
import { SearchBar } from '../components/SearchBar'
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
  handlePickDate,
  drawerOpen,
  drawerState,
  drawerItem,
  setDrawerState,
  closeDrawer,
}: Props) {
  return (
    <View className="discover-container">
      <SearchBar
        q={q}
        date={date}
        scope={scope}
        onQueryChange={handleChangeQuery}
        onSubmit={handleSubmitQuery}
        onClear={handleClearQuery}
        onScopeSelect={handleSelectScope}
        onDatePick={handlePickDate}
      />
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
