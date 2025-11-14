import { useEffect, useMemo, useState, useCallback } from 'react'
import Taro from '@tarojs/taro'
import { useUserStore } from '@/store/userStore'
import { fetchTags, updateUserTags } from '../services/TagSelectService'
import { validateWeight, toSelectedArray, TagItem } from '../domain/TagSelectDomain'

export default function useTagSelectViewModel() {
  const { state, actions } = useUserStore()
  const [allTags, setAllTags] = useState<TagItem[]>([])
  const [selected, setSelected] = useState<Record<string, number>>(() => {
    const init = state.userInfo?.tags || []
    const map: Record<string, number> = {}
    init.forEach(t => { map[String(t.id)] = t.weight })
    return map
  })
  const [loading, setLoading] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string>('')

  const categories = useMemo(() => {
    const set = new Set(allTags.map(t => t.category))
    return Array.from(set)
  }, [allTags])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        setLoading(true)
        const data = await fetchTags()
        if (mounted) {
          setAllTags(data)
          setActiveCategory(data[0]?.category || '')
        }
      } catch (error: any) {
        const message = error?.message || '标签加载失败'
        Taro.showToast({ title: message, icon: 'none' })
      } finally {
        setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  const filteredTags = useMemo(() => {
    if (!activeCategory) return allTags
    return allTags.filter(t => t.category === activeCategory)
  }, [allTags, activeCategory])

  const handleToggleTag = useCallback((id: string) => {
    setSelected(prev => {
      const next = { ...prev }
      if (id in next) {
        delete next[id]
      } else {
        next[id] = 50
      }
      return next
    })
  }, [])

  const handleChangeWeight = useCallback((id: string, weight: number) => {
    const err = validateWeight(weight)
    if (err) {
      Taro.showToast({ title: err, icon: 'none' })
      return
    }
    setSelected(prev => ({ ...prev, [id]: weight }))
  }, [])

  const handleSave = useCallback(async () => {
    if (loading) return
    const tags = toSelectedArray(selected)
    try {
      setLoading(true)
      const result = await updateUserTags(tags)
      actions.updateUserInfo({ tags: result.tags as any })
      Taro.showToast({ title: '保存成功', icon: 'success' })
      setTimeout(() => {
        Taro.navigateBack()
      }, 500)
    } catch (error: any) {
      const message = error?.message || '保存失败，请稍后再试'
      Taro.showToast({ title: message, icon: 'none' })
    } finally {
      setLoading(false)
    }
  }, [actions, loading, selected])

  return {
    loading,
    categories,
    allTags,
    activeCategory,
    filteredTags,
    selected,
    handleToggleTag,
    handleChangeWeight,
    handleSelectCategory: setActiveCategory,
    handleSave,
  }
}