import { useEffect, useState, useCallback } from 'react'
import Taro from '@tarojs/taro'
import { fetchDiscoverFeed } from '../services/DiscoverService'
import type { FeedItem } from '../types'
import { fetchWallFeed } from '../services/WallFeedService'
import { fetchProfileMe } from '@/modules/profile/services/ProfileService'
import { fetchCampaignDetail } from '@/services/campaign'
import type { WaterfallItem } from '@/components/WaterfallList/index'
import { useAppSelector } from '@/store/hooks'
import { createCofit } from '@/modules/profile/services/TodolistService'

export default function useDiscoverViewModel() {
  const isLoggedIn = useAppSelector((s) => s.user.isLoggedIn)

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
  const [scope, setScope] = useState<'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all'>('all')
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
    } finally {
      setLoading(false)
      setRefreshing(false)
      setLoadingMore(false)
    }
  }, [cursor])

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerState, setDrawerState] = useState<'half' | 'full'>('half')
  const [drawerItem, setDrawerItem] = useState<any>(null)

  const openDrawerPoster = useCallback((it: any) => {
    setDrawerItem({ type: 'poster', id: (it as any).id, image: (it as any).image, title: (it as any).title, authorAvatar: (it as any).authorAvatar, authorName: (it as any).authorName })
    setDrawerState('half')
    setDrawerOpen(true)
  }, [])

  const openDrawerTodolist = useCallback((it: any) => {
    setDrawerItem({ type: 'todolist', id: (it as any).id, title: (it as any).title, items: (it as any).items, authorAvatar: (it as any).authorAvatar, authorName: (it as any).authorName })
    setDrawerState('half')
    setDrawerOpen(true)
  }, [])

  const openDrawerProfile = useCallback((it: any) => {
    setDrawerItem({ type: 'profile', avatar: (it as any).avatar, nickname: (it as any).nickname, intro: (it as any).intro })
    setDrawerState('half')
    setDrawerOpen(true)
    // 加载更多画像信息
    fetchProfileMe().then((p) => {
      setDrawerItem({ type: 'profile', avatar: p.avatar || (it as any).avatar, nickname: p.nickname || (it as any).nickname, intro: p.intro || (it as any).intro, city: p.city, tags: p.tags, interests: p.interests })
    }).catch(() => undefined)
  }, [])

  const openDrawerCampaign = useCallback((it: any) => {
    setDrawerItem({ type: 'campaign', title: it.title, description: it.description, banner: it.banner, ctaText: it.ctaText })
    setDrawerState('half')
    setDrawerOpen(true)
    fetchCampaignDetail(it.id).then((detail) => {
      setDrawerItem({ type: 'campaign', title: detail.title, description: detail.description, banner: detail.banner, body: detail.body, tips: detail.tips, timeline: detail.timeline, ctaText: detail.ctaText })
    }).catch(() => undefined)
  }, [])

  const handleCofit = useCallback(async (id: string) => {
    if (!id) return
    if (!isLoggedIn) {
      Taro.reLaunch({ url: '/pages/login/index' })
      return
    }

    let foundType: 'poster' | 'todolist' | null = null
    setWallItems((prev) =>
      prev.map((it) => {
        if (it.type === 'poster' && it.id === id) {
          foundType = 'poster'
          return { ...it, cofit: ((it as any).cofit || 0) + 1 }
        }
        if (it.type === 'todolist') {
          const items = (it as any).items || []
          const hit = items.some((x: any) => x.id === id)
          if (!hit) return it
          foundType = 'todolist'
          return {
            ...it,
            items: items.map((x: any) => (x.id === id ? { ...x, cofit: (x.cofit || 0) + 1 } : x)),
          }
        }
        return it
      })
    )

    try {
      const resp = await createCofit({ id })
      setWallItems((prev) =>
        prev.map((it) => {
          if (foundType === 'poster' && it.type === 'poster' && it.id === resp.id) {
            return { ...it, cofit: resp.count }
          }
          if (foundType === 'todolist' && it.type === 'todolist') {
            const items = (it as any).items || []
            const hit = items.some((x: any) => x.id === resp.id)
            if (!hit) return it
            return {
              ...it,
              items: items.map((x: any) => (x.id === resp.id ? { ...x, cofit: resp.count } : x)),
            }
          }
          return it
        })
      )
      Taro.showToast({ title: '已合拍', icon: 'success' })
    } catch {
      setWallItems((prev) =>
        prev.map((it) => {
          if (foundType === 'poster' && it.type === 'poster' && it.id === id) {
            return { ...it, cofit: Math.max(0, ((it as any).cofit || 0) - 1) }
          }
          if (foundType === 'todolist' && it.type === 'todolist') {
            const items = (it as any).items || []
            const hit = items.some((x: any) => x.id === id)
            if (!hit) return it
            return {
              ...it,
              items: items.map((x: any) => (x.id === id ? { ...x, cofit: Math.max(0, (x.cofit || 0) - 1) } : x)),
            }
          }
          return it
        })
      )
    }
  }, [isLoggedIn])

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false)
    setDrawerItem(null)
  }, [])

  useEffect(() => {
    const initLoad = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetchWallFeed(undefined, { q, scope, date })
        const mapped = (response.items || []).map((it: any) => {
          if (it.type === 'poster') return { ...it, onClick: () => openDrawerPoster(it), onCofit: handleCofit }
          if (it.type === 'todolist') return { ...it, onClick: () => openDrawerTodolist(it), onCofit: handleCofit }
          if (it.type === 'profile_summary') return { ...it, onClick: () => openDrawerProfile(it) }
          if (it.type === 'campaign') return { ...it, onClick: () => openDrawerCampaign(it) }
          return it
        })
        setWallItems(mapped)
        setWallCursor(response.next_cursor)
        setWallHasMore(!!response.next_cursor)
      } catch (err: any) {
        const message = err?.message || '加载失败，请稍后再试'
        setError(message)
      } finally {
        setLoading(false)
      }
    }
    initLoad()
  }, [handleCofit, openDrawerCampaign, openDrawerPoster, openDrawerProfile, openDrawerTodolist])

  const refreshWall = useCallback(async (next?: { q?: string; scope?: typeof scope; date?: string }) => {
    const nextQ = next?.q ?? q
    const nextScope = next?.scope ?? scope
    const nextDate = next?.date ?? date
    try {
      setRefreshing(true)
      setWallCursor(undefined)
      const response = await fetchWallFeed(undefined, { q: nextQ, scope: nextScope, date: nextDate })
      const mapped = (response.items || []).map((it: any) => {
        if (it.type === 'poster') return { ...it, onClick: () => openDrawerPoster(it), onCofit: handleCofit }
        if (it.type === 'todolist') return { ...it, onClick: () => openDrawerTodolist(it), onCofit: handleCofit }
        if (it.type === 'profile_summary') return { ...it, onClick: () => openDrawerProfile(it) }
        if (it.type === 'campaign') return { ...it, onClick: () => openDrawerCampaign(it) }
        return it
      })
      setWallItems(mapped)
      setWallCursor(response.next_cursor)
      setWallHasMore(!!response.next_cursor)
      Taro.pageScrollTo({ scrollTop: 0, duration: 200 })
    } catch (err: any) {
      const message = err?.message || '加载失败，请稍后再试'
      setError(message)
    } finally {
      setRefreshing(false)
    }
  }, [date, handleCofit, openDrawerCampaign, openDrawerPoster, openDrawerProfile, openDrawerTodolist, q, scope])

  const handleRefresh = useCallback(async () => {
    return refreshWall()
  }, [refreshWall])

  const handleLoadMore = useCallback(async () => {
    if (wallLoadingMore || !wallHasMore || !wallCursor) return
    try {
      setWallLoadingMore(true)
      const response = await fetchWallFeed(wallCursor, { q, scope, date })
      const mapped = (response.items || []).map((it: any) => {
        if (it.type === 'poster') return { ...it, onClick: () => openDrawerPoster(it), onCofit: handleCofit }
        if (it.type === 'todolist') return { ...it, onClick: () => openDrawerTodolist(it), onCofit: handleCofit }
        if (it.type === 'profile_summary') return { ...it, onClick: () => openDrawerProfile(it) }
        if (it.type === 'campaign') return { ...it, onClick: () => openDrawerCampaign(it) }
        return it
      })
      setWallItems(prev => [...prev, ...mapped])
      setWallCursor(response.next_cursor)
      setWallHasMore(!!response.next_cursor)
    } catch (err: any) {
      const message = err?.message || '加载失败，请稍后再试'
      setError(message)
    } finally {
      setWallLoadingMore(false)
    }
  }, [wallLoadingMore, wallHasMore, wallCursor, q, scope, date, handleCofit, openDrawerCampaign, openDrawerPoster, openDrawerProfile, openDrawerTodolist])

  const handleChangeQuery = useCallback((value: string) => {
    setQ(value)
  }, [])

  const handleSubmitQuery = useCallback(() => {
    handleRefresh()
  }, [handleRefresh])

  const handleClearQuery = useCallback(() => {
    setQ('')
    refreshWall({ q: '' })
  }, [refreshWall])

  const handleSelectScope = useCallback((s: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all') => {
    setScope(s)
    setWallCursor(undefined)
    refreshWall({ scope: s })
  }, [refreshWall])

  const handleShiftDate = useCallback((delta: number) => {
    const d = new Date(date)
    d.setDate(d.getDate() + delta)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    const nextDate = `${y}-${m}-${dd}`
    setDate(nextDate)
    setWallCursor(undefined)
    refreshWall({ date: nextDate })
  }, [date, refreshWall])

  const handlePickDate = useCallback(async (ds: string) => {
    setDate(ds)
    return refreshWall({ date: ds })
  }, [refreshWall])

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
    drawerOpen,
    drawerState,
    drawerItem,
    setDrawerState,
    closeDrawer,
  }
}
