/**
 * Search 主视图层
 * 纯 UI 展示，所有数据通过 Props 传入
 */

import React from 'react'
import { View, Input, Text, ScrollView } from '@tarojs/components'
import WaterfallList from '@/components/WaterfallList'
import type { SearchViewModel } from '../types'

export default function SearchView({
  keyword,
  searchHistory,
  hotSearches,
  searchResults,
  searching,
  hasSearched,
  setKeyword,
  handleSearch,
  handleHistoryClick,
  handleClearHistory,
}: SearchViewModel) {
  return (
    <View className="search-page">
      {/* 搜索框 */}
      <View className="search-bar">
        <View className="search-input-wrapper">
          <Input
            className="search-input"
            type="text"
            placeholder="搜索话题、墙纸、用户..."
            value={keyword}
            onInput={(e) => setKeyword(e.detail.value)}
            onConfirm={() => handleSearch()}
            focus
          />
          {keyword && (
            <View 
              className="clear-btn"
              onClick={() => setKeyword('')}
            >
              <Text>×</Text>
            </View>
          )}
        </View>
        <View 
          className="search-btn"
          onClick={() => handleSearch()}
        >
          <Text>搜索</Text>
        </View>
      </View>

      {/* 搜索结果 */}
      {hasSearched ? (
        <View className="search-results">
          {searching ? (
            <View className="loading-state">
              <Text>搜索中...</Text>
            </View>
          ) : searchResults.length === 0 ? (
            <View className="empty-state">
              <Text className="empty-icon">🔍</Text>
              <Text className="empty-text">未找到相关内容</Text>
              <Text className="empty-hint">试试其他关键词吧</Text>
            </View>
          ) : (
            <WaterfallList items={searchResults} />
          )}
        </View>
      ) : (
        <ScrollView className="search-suggestions" scrollY>
          {/* 搜索历史 */}
          {searchHistory.length > 0 && (
            <View className="suggestion-section">
              <View className="section-header">
                <Text className="section-title">搜索历史</Text>
                <View 
                  className="clear-history-btn"
                  onClick={handleClearHistory}
                >
                  <Text>清空</Text>
                </View>
              </View>
              <View className="tag-list">
                {searchHistory.map((item, index) => (
                  <View
                    key={index}
                    className="tag-item"
                    onClick={() => handleHistoryClick(item)}
                  >
                    <Text>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* 热门搜索 */}
          <View className="suggestion-section">
            <View className="section-header">
              <Text className="section-title">热门搜索</Text>
            </View>
            <View className="tag-list">
              {hotSearches.map((item, index) => (
                <View
                  key={index}
                  className="tag-item hot"
                  onClick={() => handleHistoryClick(item)}
                >
                  <Text className="hot-index">{index + 1}</Text>
                  <Text>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  )
}
