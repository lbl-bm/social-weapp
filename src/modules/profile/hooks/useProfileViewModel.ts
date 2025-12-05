// 我的页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useCallback, useEffect, useState } from 'react'
import Taro from '@tarojs/taro'
import { fetchProfileMe, updateProfileMe } from '../services/ProfileService'
import { fetchTodolist, createTodolist, createCofit, deleteTodolist, updateTodolist } from '../services/TodolistService'
import { fetchPostersRange, deletePoster, updatePoster } from '../services/PosterService'
import type { ProfileMe, TodoItem, PosterItem, PosterEditForm, TodoEditForm, EditMode } from '../types'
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

  // 编辑相关状态
  const [editingPoster, setEditingPoster] = useState<PosterItem | null>(null)
  const [editingTodo, setEditingTodo] = useState<TodoItem | null>(null)
  const [posterEditMode, setPosterEditMode] = useState<EditMode>('create')
  const [todoEditMode, setTodoEditMode] = useState<EditMode>('create')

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
    setEditingPoster(poster)
    setPosterEditMode('edit')
    closeDrawer()
  }, [closeDrawer])

  /**
   * 关闭 Poster 编辑模态框
   */
  const closePosterEdit = useCallback(() => {
    setEditingPoster(null)
    setPosterEditMode('create')
  }, [])

  /**
   * 提交 Poster 编辑
   */
  const submitPosterEdit = useCallback(async (data: PosterEditForm) => {
    if (!editingPoster) return

    setLoading(true)
    try {
      const updated = await updatePoster(editingPoster.id, data)
      // 实时更新视图
      setPosters((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
      setPosterGroups((prev) =>
        prev.map((group) => ({
          ...group,
          items: group.items.map((p) => (p.id === updated.id ? updated : p)),
        }))
      )
      Taro.showToast({ title: '保存成功', icon: 'success' })
      closePosterEdit()
    } catch (error: any) {
      Taro.showToast({ title: error.message || '保存失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }, [editingPoster, closePosterEdit])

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

  /**
   * 打开 TodoList 编辑模态框
   */
  const handleEditTodo = useCallback((todo: TodoItem) => {
    setEditingTodo(todo)
    setTodoEditMode('edit')
    closeDrawer()
  }, [closeDrawer])

  /**
   * 关闭 TodoList 编辑模态框
   */
  const closeTodoEdit = useCallback(() => {
    setEditingTodo(null)
    setTodoEditMode('create')
  }, [])

  /**
   * 提交 TodoList 编辑
   */
  const submitTodoEdit = useCallback(async (data: TodoEditForm) => {
    if (!editingTodo) return

    setLoading(true)
    try {
      const updated = await updateTodolist(editingTodo.id, data)
      // 实时更新视图
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
      Taro.showToast({ title: '保存成功', icon: 'success' })
      closeTodoEdit()
    } catch (error: any) {
      Taro.showToast({ title: error.message || '保存失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }, [editingTodo, closeTodoEdit])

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
    // Poster 管理
    handleDeletePoster,
    handleEditPoster,
    editingPoster,
    posterEditMode,
    closePosterEdit,
    submitPosterEdit,
    // TodoList 管理
    handleDeleteTodo,
    handleEditTodo,
    editingTodo,
    todoEditMode,
    closeTodoEdit,
    submitTodoEdit,
  }
}
