import React from 'react'
import { View, Text, Swiper, SwiperItem } from '@tarojs/components'
import type { Banner, TagItem, HotSearchItem, Topic } from '../domain/ActivitiesDomain'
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
  // 将标签分成两行
  const firstRowTags = hotTags.filter((_, index) => index % 2 === 0)
  const secondRowTags = hotTags.filter((_, index) => index % 2 === 1)

  console.log('ActivitiesView render:', {
    hotSearches: hotSearches.length,
    banners: banners.length,
    bannersData: banners,
    hotTags: hotTags.length,
    recommendedTopics: recommendedTopics.length,
    loading,
  })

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

      {hotSearches.length > 0 && (
        <View className="section">
          <View className="section-header">
            <Text className="section-title">热搜TOP</Text>
          </View>
          <View className="hot-search-list">
            {hotSearches.map((item) => (
              <View
                key={item.id}
                className="hot-search-item"
                onClick={() => handleHotSearchClick(item)}
              >
                <View className="hot-search-rank">{item.rank}</View>
                <Text className="hot-search-keyword">{item.keyword}</Text>
                {item.hot && <View className="hot-search-badge">热</View>}
              </View>
            ))}
          </View>
        </View>
      )}

      <View className="banner-section">
        {banners.length > 0 ? (
          <Swiper
            className="banner-swiper"
            indicatorDots
            autoplay
            circular
            interval={3000}
            duration={500}
          >
            {banners.map((banner) => (
              <SwiperItem key={banner.id}>
                <View
                  className="banner-item"
                  onClick={() => handleBannerClick(banner)}
                >
                  <View className="banner-placeholder"></View>
                  <View className="banner-overlay">
                    <Text className="banner-title">{banner.title}</Text>
                  </View>
                </View>
              </SwiperItem>
            ))}
          </Swiper>
        ) : (
          <View className="banner-placeholder-empty">
            <Text className="banner-empty-text">暂无活动</Text>
          </View>
        )}
      </View>

      {hotTags.length > 0 && (
        <View className="section">
          <View className="section-header">
            <Text className="section-title">热门标签</Text>
          </View>
          <View className="tags-wrapper">
            <View className="tag-row">
              <View className="tags-container">
                {firstRowTags.map((tag) => (
                  <View
                    key={tag.id}
                    className="tag-item"
                    onClick={() => handleTagClick(tag)}
                  >
                    <Text className="tag-name">{tag.name}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View className="tag-row">
              <View className="tags-container">
                {secondRowTags.map((tag) => (
                  <View
                    key={tag.id}
                    className="tag-item"
                    onClick={() => handleTagClick(tag)}
                  >
                    <Text className="tag-name">{tag.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      )}

      {recommendedTopics.length > 0 && (
        <View className="section">
          <View className="section-header">
            <Text className="section-title">热门话题</Text>
          </View>
          <View className="topics-list">
            {recommendedTopics.map((topic) => (
              <View
                key={topic.id}
                className="topic-item"
                onClick={() => handleTopicClick(topic)}
              >
                <View className="topic-cover topic-cover-placeholder"></View>
                <View className="topic-content">
                  <Text className="topic-name">{topic.name}</Text>
                  {topic.description && (
                    <Text className="topic-desc">{topic.description}</Text>
                  )}
                  <View className="topic-stats">
                    {topic.postCount !== undefined && (
                      <Text className="topic-stat">{topic.postCount} 条动态</Text>
                    )}
                    {topic.followerCount !== undefined && (
                      <Text className="topic-stat">{topic.followerCount} 人关注</Text>
                    )}
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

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
