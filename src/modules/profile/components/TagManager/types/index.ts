/**
 * TagManager 组件类型定义
 */

import type { Tag, TagWithWeight } from '@/types'

/**
 * 组件 Props 定义
 */
export type TagManagerProps = {
  userTags: TagWithWeight[]
  onUpdate: (tags: TagWithWeight[]) => void
}

/**
 * ViewModel 返回值类型
 */
export type TagManagerViewModel = {
  // 状态
  allTags: Tag[]
  searchKeyword: string
  searchResults: Tag[]
  loading: boolean
  activeCategory: string
  categories: string[]
  displayTags: Tag[]
  
  // 方法
  setSearchKeyword: (keyword: string) => void
  setActiveCategory: (category: string) => void
  isTagAdded: (tagId: string) => boolean
  getTagWeight: (tagId: string) => number
  handleAddTag: (tag: Tag) => Promise<void>
  handleRemoveTag: (tagId: string) => Promise<void>
  handleUpdateWeight: (tagId: string, delta: number) => Promise<void>
}
