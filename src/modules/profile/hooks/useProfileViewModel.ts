// 我的页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { fetchProfileMe, updateProfileMe, type ProfileMe } from '../services/ProfileService'
import { fetchTodolist, createTodolist, type TodoItem } from '../services/TodolistService'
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
  const [modalOpen, setModalOpen] = useState(false)
  const [formText, setFormText] = useState('')
  const [formRoute, setFormRoute] = useState('')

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

  const handleSettings = useCallback(() => {
    Taro.navigateTo({ url: '/pages/profile-edit/index' })
  }, [])

  const handleMessage = useCallback(() => {
    Taro.redirectTo({ url: '/pages/notifications/index' })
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
      closePublish()
    } finally {
      setLoading(false)
    }
  }, [formText, formRoute, date, closePublish])

  const loadTodos = useCallback(async (d: string) => {
    const items = await fetchTodolist(d)
    return items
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
    handleSettings,
    handleMessage,
    handleQuickUpdate,
  }
}