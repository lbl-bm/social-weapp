/**
 * Search 模块类型定义
 */

import type { WaterfallItem } from '@/components/WaterfallList'

/**
 * 搜索页面 ViewModel 返回值类型
 */
export type SearchViewModel = {
  // 状态
  keyword: string
  searchHistory: string[]
  hotSearches: string[]
  searchResults: WaterfallItem[]
  searching: boolean
  hasSearched: boolean
  
  // 方法
  setKeyword: (keyword: string) => void
  handleSearch: (searchKeyword?: string) => Promise<void>
  handleHistoryClick: (item: string) => void
  handleClearHistory: () => Promise<void>
}
