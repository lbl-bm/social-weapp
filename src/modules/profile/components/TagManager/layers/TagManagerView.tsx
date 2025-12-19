/**
 * TagManager 主视图层
 * 纯 UI 展示，所有数据通过 Props 传入
 */

import React from 'react'
import { View, Text, Input, ScrollView } from '@tarojs/components'
import type { Tag, TagWithWeight } from '@/types'
import type { TagManagerViewModel } from '../types'

type TagManagerViewProps = TagManagerViewModel & {
  userTags: TagWithWeight[]
}

export default function TagManagerView({
  userTags,
  allTags,
  searchKeyword,
  loading,
  activeCategory,
  categories,
  displayTags,
  setSearchKeyword,
  setActiveCategory,
  isTagAdded,
  getTagWeight,
  handleAddTag,
  handleRemoveTag,
  handleUpdateWeight,
}: TagManagerViewProps) {
  return (
    <View className="tag-manager">
      {/* 搜索框 */}
      <View className="search-box">
        <Input
          className="search-input"
          type="text"
          placeholder="搜索标签..."
          value={searchKeyword}
          onInput={(e) => setSearchKeyword(e.detail.value)}
        />
      </View>

      {/* 分类筛选 */}
      {!searchKeyword && (
        <ScrollView className="category-tabs" scrollX>
          {categories.map(cat => (
            <View
              key={cat}
              className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              <Text>{cat === 'all' ? '全部' : cat}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {/* 我的标签 */}
      {userTags.length > 0 && (
        <View className="my-tags-section">
          <Text className="section-title">我的标签 ({userTags.length})</Text>
          <View className="tag-list">
            {userTags.map(userTag => {
              const tag = allTags.find(t => t.id === userTag.id)
              if (!tag) return null
              
              return (
                <View key={userTag.id} className="tag-item my-tag">
                  <Text className="tag-name">{tag.name}</Text>
                  <View className="tag-weight">
                    <View 
                      className="weight-btn"
                      onClick={() => handleUpdateWeight(userTag.id, -1)}
                    >
                      <Text>-</Text>
                    </View>
                    <Text className="weight-value">{userTag.weight}</Text>
                    <View 
                      className="weight-btn"
                      onClick={() => handleUpdateWeight(userTag.id, 1)}
                    >
                      <Text>+</Text>
                    </View>
                  </View>
                  <View 
                    className="remove-btn"
                    onClick={() => handleRemoveTag(userTag.id)}
                  >
                    <Text>×</Text>
                  </View>
                </View>
              )
            })}
          </View>
        </View>
      )}

      {/* 所有标签 */}
      <View className="all-tags-section">
        <Text className="section-title">
          {searchKeyword ? `搜索结果 (${displayTags.length})` : '添加标签'}
        </Text>
        {loading ? (
          <View className="loading-state">
            <Text>加载中...</Text>
          </View>
        ) : displayTags.length === 0 ? (
          <View className="empty-state">
            <Text>暂无标签</Text>
          </View>
        ) : (
          <View className="tag-list">
            {displayTags.map(tag => {
              const added = isTagAdded(tag.id)
              return (
                <View 
                  key={tag.id} 
                  className={`tag-item ${added ? 'added' : ''}`}
                  onClick={() => !added && handleAddTag(tag)}
                >
                  <Text className="tag-name">{tag.name}</Text>
                  {tag.count && (
                    <Text className="tag-count">{tag.count}</Text>
                  )}
                  {added && (
                    <Text className="added-mark">✓</Text>
                  )}
                </View>
              )
            })}
          </View>
        )}
      </View>
    </View>
  )
}
