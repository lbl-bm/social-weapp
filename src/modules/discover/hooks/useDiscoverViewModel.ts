import { useEffect, useState, useCallback } from 'react'
import Taro from '@tarojs/taro'
import { fetchDiscoverFeed } from '../services/DiscoverService'
import type { FeedItem } from '../domain/DiscoverDomain'
import { fetchWallFeed } from '../services/WallFeedService'
import type { WaterfallItem } from '@/components/WaterfallList/index'

export default function useDiscoverViewModel() {
  const [items, setItems] = useState<FeedItem[]>([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [cursor, setCursor] = useState<string | undefined>(undefined)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'Following' | 'For you' | 'Favorites'>('For you')

  const [wallItems, setWallItems] = useState<WaterfallItem[]>([])
  const [wallCursor, setWallCursor] = useState<string | undefined>(undefined)
  const [wallHasMore, setWallHasMore] = useState(true)
  const [wallLoadingMore, setWallLoadingMore] = useState(false)

  const [q, setQ] = useState<string>('')
  const [scope, setScope] = useState<'topic' | 'todolist' | 'poster' | 'profile_summary' | 'all'>('all')
  const [date, setDate] = useState<string>(() => {
    const d = new Date()
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${dd}`
  })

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
    const initLoad = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetchWallFeed(undefined, { q, scope, date })
        setWallItems(response.items || [])
        setWallCursor(response.next_cursor)
        setWallHasMore(!!response.next_cursor)
      } catch (err: any) {
        const message = err?.message || '加载失败，请稍后再试'
        setError(message)
        Taro.showToast({ title: message, icon: 'none' })
      } finally {
        setLoading(false)
      }
    }
    initLoad()
  }, [])

  const handleRefresh = useCallback(async () => {
    try {
      setRefreshing(true)
      setWallCursor(undefined)
      const response = await fetchWallFeed(undefined, { q, scope, date })
      setWallItems(response.items || [])
      setWallCursor(response.next_cursor)
      setWallHasMore(!!response.next_cursor)
      Taro.pageScrollTo({ scrollTop: 0, duration: 200 })
    } catch (err: any) {
      const message = err?.message || '加载失败，请稍后再试'
      setError(message)
      Taro.showToast({ title: message, icon: 'none' })
    } finally {
      setRefreshing(false)
    }
  }, [q, scope, date])

  const handleLoadMore = useCallback(async () => {
    if (wallLoadingMore || !wallHasMore || !wallCursor) return
    try {
      setWallLoadingMore(true)
      const response = await fetchWallFeed(wallCursor, { q, scope, date })
      setWallItems(prev => [...prev, ...(response.items || [])])
      setWallCursor(response.next_cursor)
      setWallHasMore(!!response.next_cursor)
    } catch (err: any) {
      const message = err?.message || '加载失败，请稍后再试'
      setError(message)
      Taro.showToast({ title: message, icon: 'none' })
    } finally {
      setWallLoadingMore(false)
    }
  }, [wallLoadingMore, wallHasMore, wallCursor, q, scope, date])

  const handleChangeQuery = useCallback((value: string) => {
    setQ(value)
  }, [])

  const handleSubmitQuery = useCallback(() => {
    handleRefresh()
  }, [handleRefresh])

  const handleClearQuery = useCallback(() => {
    setQ('')
    handleRefresh()
  }, [handleRefresh])

  const handleSelectScope = useCallback((s: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'all') => {
    setScope(s)
    setWallCursor(undefined)
    handleRefresh()
  }, [handleRefresh])

  const handleShiftDate = useCallback((delta: number) => {
    const d = new Date(date)
    d.setDate(d.getDate() + delta)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    setDate(`${y}-${m}-${dd}`)
    setWallCursor(undefined)
    handleRefresh()
  }, [date, handleRefresh])

  const handlePickDate = useCallback(async (ds: string) => {
    try {
      setRefreshing(true)
      setDate(ds)
      setWallCursor(undefined)
      const response = await fetchWallFeed(undefined, { q, scope, date: ds })
      setWallItems(response.items || [])
      setWallCursor(response.next_cursor)
      setWallHasMore(!!response.next_cursor)
      Taro.pageScrollTo({ scrollTop: 0, duration: 200 })
    } catch (err: any) {
      const message = err?.message || '加载失败，请稍后再试'
      setError(message)
      Taro.showToast({ title: message, icon: 'none' })
    } finally {
      setRefreshing(false)
    }
  }, [q, scope])

  const handleTabChange = useCallback((tab: 'Following' | 'For you' | 'Favorites') => {
    setActiveTab(tab)
    setCursor(undefined)
    setItems([])
    loadFeed(true)
  }, [loadFeed])

  return {
    wallItems,
    loading,
    refreshing,
    loadingMore: wallLoadingMore,
    hasMore: wallHasMore,
    error,
    activeTab,
    q,
    date,
    scope,
    handleRefresh,
    handleLoadMore,
    handleTabChange,
    handleChangeQuery,
    handleSubmitQuery,
    handleClearQuery,
    handleSelectScope,
    handleShiftDate,
    handlePickDate,
  }
}