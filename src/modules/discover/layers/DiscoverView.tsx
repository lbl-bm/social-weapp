import React from 'react'
import { View, Text } from '@tarojs/components'
import type { FeedItem } from '../domain/DiscoverDomain'
import { formatTime } from '../domain/DiscoverDomain'
import './DiscoverView.scss'

type Props = {
  items: FeedItem[]
  loading: boolean
  refreshing: boolean
  loadingMore: boolean
  hasMore: boolean
  activeTab: 'Following' | 'For you' | 'Favorites'
  handleRefresh: () => void
  handleLoadMore: () => void
  handleTabChange: (tab: 'Following' | 'For you' | 'Favorites') => void
}

export default function DiscoverView({
  items,
  loading,
  refreshing,
  loadingMore,
  hasMore,
  activeTab,
  handleRefresh,
  handleLoadMore,
  handleTabChange,
}: Props) {
  // 直接使用服务返回的 items 渲染

  return (
    <View className="discover-container">
      <View className="tabs">
        <View 
          className={`tab ${activeTab === 'Following' ? 'active' : ''}`}
          onClick={() => handleTabChange('Following')}
        >
          <Text>Following</Text>
        </View>
        <View 
          className={`tab ${activeTab === 'For you' ? 'active' : ''}`}
          onClick={() => handleTabChange('For you')}
        >
          <Text>For you</Text>
        </View>
        <View 
          className={`tab ${activeTab === 'Favorites' ? 'active' : ''}`}
          onClick={() => handleTabChange('Favorites')}
        >
          <Text>Favorites</Text>
        </View>
      </View>

      <View className="feed">
        {loading && items.length === 0 ? (
          <View className="loading">加载中...</View>
        ) : items.length === 0 ? (
          <View className="empty">暂无内容</View>
        ) : (
          <View>
            {items.map((item, index) => {
              const hasImage = item.type === 'post' && item.images && item.images.length > 0 && item.images[0]
              const groupName = item.type === 'post'
                ? (item.tags && item.tags.length > 0 ? item.tags[0].name : '')
                : (item.type === 'topic' ? item.topic.name : '')
              const ts = 'ts' in item ? item.ts : undefined

              return (
                <View key={item.id} className="post">
                  <View className="post-head">
                    <View className={`avatar ${index % 2 === 1 ? 'alt' : ''}`}></View>
                    <View className="meta">
                      <View className="title">
                        <Text className="name">{item.type === 'user_card' ? item.user.nickname : item.author.nickname}</Text>
                        {groupName && item.type !== 'user_card' && <Text className="group"> in {groupName}</Text>}
                      </View>
                      {ts !== undefined && <View className="sub">{formatTime(ts)}</View>}
                    </View>
                    <View className="more">
                      <View className="dot"></View>
                      <View className="dot"></View>
                      <View className="dot"></View>
                    </View>
                  </View>

                  {item.type === 'post' && hasImage && <View className="photo large"></View>}
                  {item.type === 'post' && !hasImage && <View className="body-text">{item.text}</View>}
                  {item.type === 'post' && hasImage && item.text && <View className="desc">{item.text}</View>}
                  {item.type === 'topic' && <View className="body-text">{item.content}</View>}
                  {item.type === 'user_card' && item.user.intro && <View className="body-text">{item.user.intro}</View>}
                  {item.type === 'user_card' && item.user.tags && item.user.tags.length > 0 && (
                    <View className="tags">
                      {item.user.tags.map(tag => (
                        <View key={tag.id} className="tag">{tag.name}</View>
                      ))}
                    </View>
                  )}

                  {(item.type === 'post' || item.type === 'topic') && (
                    <View className="actions">
                      <View className="action">
                        <View className="icon-heart"></View>
                        <Text>{item.type === 'post' ? item.counters.likes : 0} likes</Text>
                      </View>
                      <View className="action">
                        <View className="icon-comment"></View>
                        <Text>{item.type === 'post' ? item.counters.comments : 0} comments</Text>
                      </View>
                    </View>
                  )}
                </View>
              )
            })}
            {loadingMore && (
              <View className="loading-more">加载更多...</View>
            )}
            {!hasMore && items.length > 0 && (
              <View className="no-more">没有更多了</View>
            )}
          </View>
        )}
      </View>
    </View>
  )
}