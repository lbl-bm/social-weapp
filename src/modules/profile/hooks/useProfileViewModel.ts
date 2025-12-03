// 我的页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { fetchProfileMe, updateProfileMe } from '../services/ProfileService'
import { fetchTodolist, createTodolist, createCofit } from '../services/TodolistService'
import { fetchPostersRange } from '../services/PosterService'
import type { ProfileMe, TodoItem, PosterItem } from '../types'
import { useUserStore } from '@/store/userStore'

export default function useProfileViewModel() {
  const [title] = useState('我的')
  const { state, actions } = useUserStore()
  const [profile, setProfile] = useState<ProfileMe | null>(null)
  const [loading, setLoading] = useState(false)
  const [date, setDate] = useState<string>(() => {
    const d = new Date()
    const m = `${d.getMonth() + 1}`.padStart(2, '0')
    const day = `${d.getDate()}`.padStart(2, '0')
    return `${d.getFullYear()}-${m}-${day}`
  })
  const [todos, setTodos] = useState<TodoItem[]>([])
  const [posters, setPosters] = useState<PosterItem[]>([])
  const [posterGroups, setPosterGroups] = useState<{ date: string; items: PosterItem[] }[]>([])
  const [posterPreview, setPosterPreview] = useState<PosterItem | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [formText, setFormText] = useState('')
  const [formRoute, setFormRoute] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerState, setDrawerState] = useState<'half' | 'full'>('half')
  const [drawerItem, setDrawerItem] = useState<any>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProfileMe()
      .then((data) => {
        if (!mounted) return
        setProfile(data)
        actions.setUserInfo({
          id: data.id,
          nickname: data.nickname,
          avatar: data.avatar,
          city: data.city,
          intro: data.intro,
          interests: data.interests,
          tags: data.tags,
        } as any)
      })
      .finally(() => setLoading(false))
    return () => {
      mounted = false
    }
  }, [actions])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchTodolist(date)
      .then((items) => {
        if (!mounted) return
        setTodos(items)
      })
      .finally(() => setLoading(false))
    return () => {
      mounted = false
    }
  }, [date])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchPostersRange(date, 14)
      .then((items) => {
        if (!mounted) return
        setPosters(items)
        const map = new Map<string, PosterItem[]>()
        items.forEach((it) => {
          const arr = map.get(it.date) || []
          arr.push(it)
          map.set(it.date, arr)
        })
        const groups = Array.from(map.entries())
          .sort((a, b) => (a[0] < b[0] ? 1 : -1))
          .map(([d, arr]) => ({ date: d, items: arr }))
        setPosterGroups(groups)
      })
      .finally(() => setLoading(false))
    return () => {
      mounted = false
    }
  }, [date])

  const handleSettings = useCallback(() => {
    Taro.navigateTo({ url: '/pages/settings/index' })
  }, [])

  const handleMessage = useCallback(() => {
    Taro.navigateTo({ url: '/pages/notifications/index' })
  }, [])

  const handleQuickUpdate = useCallback(async (partial: Partial<ProfileMe>) => {
    setLoading(true)
    try {
      const updated = await updateProfileMe(partial)
      setProfile(updated)
      actions.updateUserInfo(updated as any)
    } finally {
      setLoading(false)
    }
  }, [actions])

  const handleDateChange = useCallback((val: string) => {
    setDate(val)
  }, [])

  const openPublish = useCallback(() => {
    setModalOpen(true)
  }, [])

  const closePublish = useCallback(() => {
    setModalOpen(false)
    setFormText('')
    setFormRoute('')
  }, [])

  const submitPublish = useCallback(async () => {
    if (!formText.trim()) {
      Taro.showToast({ title: '请输入内容', icon: 'none' })
      return
    }
    setLoading(true)
    try {
      const created = await createTodolist({ text: formText.trim(), route: formRoute.trim() || undefined, date })
      setTodos((prev) => [created, ...prev])
      Taro.showToast({ title: '已发布', icon: 'success' })
      try {
        const items = await fetchPostersRange(date, 14)
        setPosters(items)
      } catch {}
      closePublish()
    } finally {
      setLoading(false)
    }
  }, [formText, formRoute, date, closePublish])

  const loadTodos = useCallback(async (d: string) => {
    const items = await fetchTodolist(d)
    return items
  }, [])

  const handleCofit = useCallback(async (id: string) => {
    try {
      setTodos((prev) => prev.map((it) => (it.id === id ? { ...it, cofit: (it.cofit || 0) + 1 } : it)))
      const resp = await createCofit({ id })
      setTodos((prev) => prev.map((it) => (it.id === resp.id ? { ...it, cofit: resp.count } : it)))
      Taro.showToast({ title: '已合拍', icon: 'success' })
    } catch {
      Taro.showToast({ title: '网络较慢，已重试', icon: 'none' })
    }
  }, [])

  const openPoster = useCallback((p: PosterItem) => {
    setPosterPreview(p)
  }, [])

  const closePoster = useCallback(() => {
    setPosterPreview(null)
  }, [])

  const openDrawerPoster = useCallback((p: PosterItem, authorAvatar?: string, authorName?: string) => {
    setDrawerItem({ type: 'poster', image: p.cover || '', title: p.title || p.mood || '墙纸', authorAvatar, authorName })
    setDrawerState('half')
    setDrawerOpen(true)
  }, [])

  const openDrawerTodolist = useCallback((items: TodoItem[], authorAvatar?: string, authorName?: string) => {
    setDrawerItem({ type: 'todolist', title: '此刻', items, authorAvatar, authorName })
    setDrawerState('half')
    setDrawerOpen(true)
  }, [])

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false)
    setDrawerItem(null)
  }, [])

  const tags = profile?.tags || state.userInfo?.tags || []
  const interests = profile?.interests || state.userInfo?.interests || []

    return {
    title,
    loading,
    avatar: profile?.avatar || state.userInfo?.avatar || '',
    nickname: profile?.nickname || state.userInfo?.nickname || '匿名用户',
    city: profile?.city || state.userInfo?.city || '',
    intro: profile?.intro || state.userInfo?.intro || '',
    tags,
    interests,
    date,
    todos,
    posters,
    posterGroups,
    posterPreview,
    modalOpen,
    formText,
    formRoute,
    setFormText,
    setFormRoute,
    handleDateChange,
    openPublish,
    closePublish,
    submitPublish,
    loadTodos,
    handleCofit,
    openPoster,
    closePoster,
    handleSettings,
    handleMessage,
    handleQuickUpdate,
    drawerOpen,
    drawerState,
    drawerItem,
    setDrawerState,
    openDrawerPoster,
    openDrawerTodolist,
    closeDrawer,
  }
}
