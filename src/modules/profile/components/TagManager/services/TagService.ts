/**
 * TagManager 业务逻辑层
 * 纯函数，不依赖 React/Taro UI API
 */

import type { Tag } from '@/types'

/**
 * 过滤标签列表（按分类）
 */
export function filterTagsByCategory(tags: Tag[], category: string): Tag[] {
  if (category === 'all') {
    return tags
  }
  return tags.filter(tag => tag.category === category)
}

/**
 * 检查标签是否已添加
 */
export function checkTagAdded(tagId: string, userTagIds: string[]): boolean {
  return userTagIds.includes(tagId)
}

/**
 * 计算新的权重值（限制在 1-10 之间）
 */
export function calculateNewWeight(currentWeight: number, delta: number): number {
  return Math.max(1, Math.min(10, currentWeight + delta))
}

/**
 * 获取显示的标签列表
 * 根据搜索关键词和分类筛选
 */
export function getDisplayTags(
  allTags: Tag[],
  searchResults: Tag[],
  searchKeyword: string,
  activeCategory: string
): Tag[] {
  if (searchKeyword.trim()) {
    return searchResults
  }
  
  return filterTagsByCategory(allTags, activeCategory)
}
