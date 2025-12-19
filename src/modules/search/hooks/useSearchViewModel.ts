/**
 * Search ViewModel 层
 * 负责搜索页面的状态管理和业务逻辑
 */

import { useState, useCallback, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { searchContent, getSearchHistory, addSearchHistory, clearSearchHistory } from '@/services/search'
import type { WaterfallItem } from '@/components/WaterfallList'
import type { SearchViewModel } from '../types'

export default function useSearchViewModel(): SearchViewModel {
  const [keyword, setKeyword] = useState('')
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const [hotSearches, setHotSearches] = useState<string[]>([])
  const [searchResults, setSearchResults] = useState<WaterfallItem[]>([])
  const [searching, setSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  // 从URL参数获取关键词
  useEffect(() => {
    const instance = Taro.getCurrentInstance()
    const urlKeyword = instance.router?.params?.keyword
    if (urlKeyword) {
      const decodedKeyword = decodeURIComponent(urlKeyword)
      setKeyword(decodedKeyword)
      // 自动搜索
      setTimeout(() => {
        handleSearch(decodedKeyword)
      }, 100)
    }
  }, [])

  // 加载搜索历史和热搜
  useEffect(() => {
    const loadData = async () => {
      try {
        const history = await getSearchHistory()
        setSearchHistory(history)
        
        // 热搜词（可以从后端获取）
        setHotSearches(['城市散步', '咖啡时光', '阅读角落', '音乐分享', '摄影日常'])
      } catch (error) {
        console.error('Failed to load search data:', error)
      }
    }
    loadData()
  }, [])

  // 执行搜索
  const handleSearch = useCallback(async (searchKeyword?: string) => {
    const kw = searchKeyword || keyword
    if (!kw.trim()) {
      Taro.showToast({ title: '请输入搜索关键词', icon: 'none' })
      return
    }

    try {
      setSearching(true)
      setHasSearched(true)
      
      const results = await searchContent(kw.trim())
      setSearchResults(results)
      
      // 添加到搜索历史
      await addSearchHistory(kw.trim())
      const history = await getSearchHistory()
      setSearchHistory(history)
    } catch (error) {
      console.error('Search failed:', error)
      Taro.showToast({ title: '搜索失败', icon: 'none' })
    } finally {
      setSearching(false)
    }
  }, [keyword])

  // 点击历史记录
  const handleHistoryClick = useCallback((item: string) => {
    setKeyword(item)
    handleSearch(item)
  }, [handleSearch])

  // 清空搜索历史
  const handleClearHistory = useCallback(async () => {
    try {
      await Taro.showModal({
        title: '确认清空',
        content: '确定要清空搜索历史吗？',
      })
      
      await clearSearchHistory()
      setSearchHistory([])
      Taro.showToast({ title: '已清空', icon: 'success' })
    } catch (error: any) {
      if (error.errMsg?.includes('cancel')) return
      console.error('Failed to clear history:', error)
    }
  }, [])

  return {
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
  }
}
