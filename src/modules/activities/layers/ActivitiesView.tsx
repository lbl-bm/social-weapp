import React from 'react'
import { View, Text } from '@tarojs/components'
import type { Banner, TagItem, HotSearchItem, Topic } from '../types'
import { HotSearchList } from '../components/HotSearchList'
import { BannerSwiper } from '../components/BannerSwiper'
import { HotTags } from '../components/HotTags'
import { RecommendedTopics } from '../components/RecommendedTopics'
import './ActivitiesView.scss'

type Props = {
  hotSearches: HotSearchItem[]
  banners: Banner[]
  hotTags: TagItem[]
  recommendedTopics: Topic[]
  loading: boolean
  refreshing: boolean
  handleRefresh: () => void
  handleSearchClick: () => void
  handleHotSearchClick: (item: HotSearchItem) => void
  handleBannerClick: (banner: Banner) => void
  handleTagClick: (tag: TagItem) => void
  handleTopicClick: (topic: Topic) => void
}

export default function ActivitiesView({
  hotSearches,
  banners,
  hotTags,
  recommendedTopics,
  loading,
  refreshing,
  handleSearchClick,
  handleHotSearchClick,
  handleBannerClick,
  handleTagClick,
  handleTopicClick,
}: Props) {
  if (loading && banners.length === 0 && hotTags.length === 0 && recommendedTopics.length === 0) {
    return (
      <View className="activities-container">
        <View className="loading">加载中...</View>
      </View>
    )
  }

  return (
    <View className="activities-container">
      <View className="search-section">
        <View className="search-bar" onClick={handleSearchClick}>
          <View className="search-icon">🔍</View>
          <Text className="search-placeholder">搜索话题、标签、用户</Text>
        </View>
      </View>

      <HotSearchList items={hotSearches} onItemClick={handleHotSearchClick} />

      <BannerSwiper banners={banners} onBannerClick={handleBannerClick} />

      <HotTags tags={hotTags} onTagClick={handleTagClick} />

      <RecommendedTopics topics={recommendedTopics} onTopicClick={handleTopicClick} />

      {banners.length === 0 && hotTags.length === 0 && recommendedTopics.length === 0 && (
        <View className="empty-state">
          <View className="empty-icon">📭</View>
          <View className="empty-title">暂无内容</View>
          <View className="empty-desc">下拉刷新试试吧</View>
        </View>
      )}
    </View>
  )
}
