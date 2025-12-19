// 我的页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { fetchProfileMe, updateProfileMe } from '../services/ProfileService'
import { fetchTodolist, createCofit, deleteTodolist, updateTodolist, createTodolist } from '../services/TodolistService'
import { fetchPostersRange, deletePoster, updatePoster, createPoster } from '../services/PosterService'
import { createMood, updateMood, deleteMood } from '../services/MoodService'
import type { ProfileMe, TodoItem, PosterItem, MoodItem, PosterEditForm, TodoEditForm, MoodEditForm } from '../types'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { updateUserInfo } from '@/store/slices/userSlice'

export default function useProfileViewModel() {
  const [title] = useState('我的')
  const dispatch = useAppDispatch()
  const userInfo = useAppSelector((state) => state.user.userInfo)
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
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerState, setDrawerState] = useState<'half' | 'full'>('half')
  const [drawerItem, setDrawerItem] = useState<any>(null)
  
  // 标签管理
  const [tagManagerOpen, setTagManagerOpen] = useState(false)

  // 编辑模态框状态
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [editModalType, setEditModalType] = useState<'poster' | 'mood' | 'todo'>('poster')
  const [editModalData, setEditModalData] = useState<PosterItem | TodoItem | MoodItem | null>(null)
  const [editSubmitting, setEditSubmitting] = useState(false)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchProfileMe()
      .then((data) => {
        if (!mounted) return
        setProfile(data)
        dispatch(updateUserInfo({
          id: data.id,
          nickname: data.nickname,
          avatar: data.avatar,
          city: data.city,
          intro: data.intro,
          interests: data.interests,
          tags: data.tags,
        }))
      })
      .finally(() => setLoading(false))
    return () => {
      mounted = false
    }
  }, [dispatch])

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
      dispatch(updateUserInfo(updated as any))
    } finally {
      setLoading(false)
    }
  }, [dispatch])

  const handleDateChange = useCallback((val: string) => {
    setDate(val)
  }, [])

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
    setDrawerItem({ type: 'poster', id: p.id, image: p.cover || '', title: p.title || p.mood || '墙纸', authorAvatar, authorName })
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

  // ========== Poster 管理功能 ==========
  
  /**
   * 删除 Poster
   */
  const handleDeletePoster = useCallback(async (posterId: string) => {
    try {
      await Taro.showModal({
        title: '确认删除',
        content: '删除后无法恢复，是否继续？',
      })
    } catch {
      return // 用户取消
    }

    setLoading(true)
    try {
      await deletePoster(posterId)
      // 实时更新视图：从 posters 和 posterGroups 中移除
      setPosters((prev) => prev.filter((p) => p.id !== posterId))
      setPosterGroups((prev) =>
        prev
          .map((group) => ({
            ...group,
            items: group.items.filter((p) => p.id !== posterId),
          }))
          .filter((group) => group.items.length > 0)
      )
      Taro.showToast({ title: '已删除', icon: 'success' })
      closeDrawer()
    } catch (error: any) {
      Taro.showToast({ title: error.message || '删除失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }, [closeDrawer])

  /**
   * 打开 Poster 编辑模态框
   */
  const handleEditPoster = useCallback((poster: PosterItem) => {
    setEditModalType('poster')
    setEditModalData(poster)
    setEditModalOpen(true)
    closeDrawer()
  }, [closeDrawer])

  /**
   * 打开 TodoList 编辑模态框
   */
  const handleEditTodo = useCallback((todo: TodoItem) => {
    setEditModalType('todo')
    setEditModalData(todo)
    setEditModalOpen(true)
    closeDrawer()
  }, [closeDrawer])

  /**
   * 关闭编辑模态框
   */
  const closeEditModal = useCallback(() => {
    setEditModalOpen(false)
    setEditModalData(null)
  }, [])

  /**
   * 提交编辑表单
   */
  const submitEditModal = useCallback(async (data: any) => {
    if (!editModalData) return

    setEditSubmitting(true)
    try {
      if (editModalType === 'poster') {
        const updated = await updatePoster(editModalData.id, data as PosterEditForm)
        // 实时更新视图
        setPosters((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
        setPosterGroups((prev) =>
          prev.map((group) => ({
            ...group,
            items: group.items.map((p) => (p.id === updated.id ? updated : p)),
          }))
        )
        Taro.showToast({ title: '保存成功', icon: 'success' })
      } else if (editModalType === 'todo') {
        const updated = await updateTodolist(editModalData.id, data as TodoEditForm)
        setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
        Taro.showToast({ title: '保存成功', icon: 'success' })
      } else if (editModalType === 'mood') {
        const updated = await updateMood(editModalData.id, data as MoodEditForm)
        Taro.showToast({ title: '保存成功', icon: 'success' })
      }
      closeEditModal()
    } catch (error: any) {
      console.error('编辑失败:', error)
      Taro.showToast({ title: error.message || '保存失败', icon: 'none' })
      throw error
    } finally {
      setEditSubmitting(false)
    }
  }, [editModalType, editModalData, closeEditModal])

  // ========== TodoList 管理功能 ==========

  /**
   * 删除 TodoList
   */
  const handleDeleteTodo = useCallback(async (todoId: string) => {
    try {
      await Taro.showModal({
        title: '确认删除',
        content: '删除后无法恢复，是否继续？',
      })
    } catch {
      return // 用户取消
    }

    setLoading(true)
    try {
      await deleteTodolist(todoId)
      // 实时更新视图
      setTodos((prev) => prev.filter((t) => t.id !== todoId))
      Taro.showToast({ title: '已删除', icon: 'success' })
      closeDrawer()
    } catch (error: any) {
      Taro.showToast({ title: error.message || '删除失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }, [closeDrawer])

  // ========== 发布功能（接入 CalendarWall） ==========

  /**
   * 统一发布处理函数
   * 由 CalendarWall 调用，根据类型创建对应内容并更新视图
   */
  const handlePublish = useCallback(async (type: 'poster' | 'mood' | 'todo', payload: any) => {
    setLoading(true)
    try {
      if (type === 'poster') {
        // 创建墙纸
        const newPoster = await createPoster({
          title: payload.title || '',
          mood: payload.mood || '',
          topic: payload.topic,
          cover: payload.cover,
          date: date,
        })
        // 实时更新视图
        setPosters((prev) => [newPoster, ...prev])
        setPosterGroups((prev) => {
          const targetGroup = prev.find((g) => g.date === date)
          if (targetGroup) {
            return prev.map((g) =>
              g.date === date ? { ...g, items: [newPoster, ...g.items] } : g
            )
          } else {
            return [{ date, items: [newPoster] }, ...prev]
          }
        })
        Taro.showToast({ title: '发布成功', icon: 'success' })
      } else if (type === 'mood') {
        // 创建心情动态
        const newMood = await createMood({
          title: payload.title,
          text: payload.text || '',
          durationHours: payload.durationHours,
          useLocation: payload.useLocation,
          scope: payload.scope,
          date: date,
        })
        Taro.showToast({ title: '发布成功', icon: 'success' })
      } else if (type === 'todo') {
        // 创建待办事项
        const newTodo = await createTodolist({
          text: payload.text || '',
          route: payload.route,
          date: date,
        })
        // 实时更新视图
        setTodos((prev) => [newTodo, ...prev])
        Taro.showToast({ title: '发布成功', icon: 'success' })
      }
    } catch (error: any) {
      console.error('发布失败:', error)
      Taro.showToast({ title: error.message || '发布失败', icon: 'none' })
      throw error
    } finally {
      setLoading(false)
    }
  }, [date])

  const tags = profile?.tags || userInfo?.tags || []
  const interests = profile?.interests || userInfo?.interests || []

  // 打开标签管理
  const handleOpenTagManager = useCallback(() => {
    setTagManagerOpen(true)
  }, [])

  // 关闭标签管理
  const handleCloseTagManager = useCallback(() => {
    setTagManagerOpen(false)
  }, [])

  // 更新标签
  const handleUpdateTags = useCallback(async (newTags: any[]) => {
    try {
      const updated = await updateProfileMe({ tags: newTags })
      setProfile(updated)
      dispatch(updateUserInfo({ tags: newTags }))
    } catch (error) {
      console.error('Failed to update tags:', error)
    }
  }, [dispatch])

    return {
    title,
    loading,
    avatar: profile?.avatar || userInfo?.avatar || '',
    nickname: profile?.nickname || userInfo?.nickname || '匿名用户',
    city: profile?.city || userInfo?.city || '',
    intro: profile?.intro || userInfo?.intro || '',
    tags,
    interests,
    profile,
    tagManagerOpen,
    handleOpenTagManager,
    handleCloseTagManager,
    handleUpdateTags,
    date,
    todos,
    posters,
    posterGroups,
    posterPreview,
    handleDateChange,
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
    // Poster 管理
    handleDeletePoster,
    handleEditPoster,
    // TodoList 管理
    handleDeleteTodo,
    handleEditTodo,
    // 编辑模态框
    editModalOpen,
    editModalType,
    editModalData,
    closeEditModal,
    submitEditModal,
    editSubmitting,
    // 发布功能
    handlePublish,
  }
}
