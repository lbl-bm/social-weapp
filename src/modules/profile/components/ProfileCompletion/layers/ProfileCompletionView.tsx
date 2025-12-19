/**
 * ProfileCompletion 主视图层
 * 纯 UI 展示，所有数据通过 Props 传入
 */

import React from 'react'
import { View, Text } from '@tarojs/components'
import type { ProfileCompletionViewModel } from '../types'

type ProfileCompletionViewProps = ProfileCompletionViewModel & {
  onManageTags?: () => void
}

export default function ProfileCompletionView({
  completion,
  level,
  suggestions,
  handleShowSuggestions,
  onManageTags,
}: ProfileCompletionViewProps) {
  return (
    <View className="profile-completion">
      <View className="completion-header">
        <View className="completion-info">
          <Text className="completion-label">画像完成度</Text>
          <View className="completion-level" style={{ color: level.color }}>
            <Text className="level-text">{level.level}</Text>
            <Text className="completion-value">{completion}%</Text>
          </View>
        </View>
        <View className="completion-actions">
          {suggestions.length > 0 && (
            <View className="action-btn" onClick={handleShowSuggestions}>
              <Text>查看建议</Text>
            </View>
          )}
          {onManageTags && (
            <View className="action-btn primary" onClick={onManageTags}>
              <Text>管理标签</Text>
            </View>
          )}
        </View>
      </View>

      <View className="completion-bar">
        <View 
          className="completion-progress" 
          style={{ 
            width: `${completion}%`,
            backgroundColor: level.color 
          }}
        />
      </View>

      <Text className="completion-desc">{level.description}</Text>

      {suggestions.length > 0 && (
        <View className="quick-suggestions">
          {suggestions.slice(0, 2).map((suggestion, index) => (
            <View key={index} className="suggestion-item">
              <Text className="suggestion-icon">💡</Text>
              <Text className="suggestion-text">{suggestion}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  )
}
