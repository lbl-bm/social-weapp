import { useEffect, useState, useCallback } from 'react'
import Taro from '@tarojs/taro'
import { fetchDiscoverFeed } from '../services/DiscoverService'
import type { FeedItem } from '../domain/DiscoverDomain'

export default function useDiscoverViewModel() {
  const [items, setItems] = useState<FeedItem[]>([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [cursor, setCursor] = useState<string | undefined>(undefined)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'Following' | 'For you' | 'Favorites'>('For you')

  const loadFeed = useCallback(async (isRefresh = false, nextCursor?: string) => {
    try {
      if (isRefresh) {
        setRefreshing(true)
      } else if (nextCursor) {
        setLoadingMore(true)
      } else {
        setLoading(true)
      }
      setError(null)

      const currentCursor = isRefresh ? undefined : (nextCursor || cursor)
      const response = await fetchDiscoverFeed(currentCursor)
      
      if (isRefresh || !nextCursor) {
        setItems(response.items || [])
      } else {
        setItems(prev => [...prev, ...(response.items || [])])
      }
      
      setCursor(response.cursor)
      setHasMore(response.hasMore)
    } catch (err: any) {
      const message = err?.message || '加载失败，请稍后再试'
      setError(message)
      Taro.showToast({ title: message, icon: 'none' })
    } finally {
      setLoading(false)
      setRefreshing(false)
      setLoadingMore(false)
    }
  }, [cursor])

  useEffect(() => {
    console.log('useEffect initLoad triggered')
    const initLoad = async () => {
      try {
        console.log('Starting initLoad')
        setLoading(true)
        setError(null)
        console.log('Calling fetchDiscoverFeed')
        const response = await fetchDiscoverFeed()
        console.log('Discover feed loaded:', response)
        console.log('Setting items:', response.items)
        setItems(response.items || [])
        setCursor(response.cursor)
        setHasMore(response.hasMore)
        console.log('State updated')
      } catch (err: any) {
        console.error('Discover feed error:', err)
        const message = err?.message || '加载失败，请稍后再试'
        setError(message)
        Taro.showToast({ title: message, icon: 'none' })
      } finally {
        setLoading(false)
        console.log('Loading set to false')
      }
    }
    initLoad()
  }, [])

  const handleRefresh = useCallback(() => {
    setCursor(undefined)
    loadFeed(true)
  }, [loadFeed])

  const handleLoadMore = useCallback(() => {
    if (!loadingMore && hasMore && cursor) {
      loadFeed(false, cursor)
    }
  }, [loadingMore, hasMore, cursor, loadFeed])

  const handleTabChange = useCallback((tab: 'Following' | 'For you' | 'Favorites') => {
    setActiveTab(tab)
    setCursor(undefined)
    setItems([])
    loadFeed(true)
  }, [loadFeed])

  return {
    items,
    loading,
    refreshing,
    loadingMore,
    hasMore,
    error,
    activeTab,
    handleRefresh,
    handleLoadMore,
    handleTabChange,
  }
}