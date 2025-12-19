/**
 * TagManager ViewModel 层
 * 负责状态管理和业务逻辑调用
 */

import { useState, useCallback, useEffect, useMemo } from 'react'
import Taro from '@tarojs/taro'
import type { Tag } from '@/types'
import type { TagManagerProps, TagManagerViewModel } from '../types'
import { fetchTags, addUserTag, updateTagWeight, removeUserTag, searchTags } from '@/services/tag'
import { getDisplayTags, checkTagAdded, calculateNewWeight } from '../services/TagService'

export default function useTagManagerViewModel(
  props: TagManagerProps
): TagManagerViewModel {
  const { userTags, onUpdate } = props

  // 状态管理
  const [allTags, setAllTags] = useState<Tag[]>([])
  const [searchKeyword, setSearchKeyword] = useState('')
  const [searchResults, setSearchResults] = useState<Tag[]>([])
  const [loading, setLoading] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const categories = ['all', '影视', '音乐', '运动', '动漫游戏', '阅读', '摄影', '美食', '旅行', '数码']

  // 加载所有标签
  useEffect(() => {
    const loadTags = async () => {
      try {
        setLoading(true)
        const tags = await fetchTags()
        setAllTags(tags)
      } catch (error) {
        console.error('Failed to load tags:', error)
      } finally {
        setLoading(false)
      }
    }
    loadTags()
  }, [])

  // 搜索标签（防抖）
  useEffect(() => {
    if (!searchKeyword.trim()) {
      setSearchResults([])
      return
    }

    const timer = setTimeout(async () => {
      try {
        const results = await searchTags(searchKeyword)
        setSearchResults(results)
      } catch (error) {
        console.error('Failed to search tags:', error)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [searchKeyword])

  // 计算显示的标签列表
  const displayTags = useMemo(() => {
    return getDisplayTags(allTags, searchResults, searchKeyword, activeCategory)
  }, [allTags, searchResults, searchKeyword, activeCategory])

  // 检查标签是否已添加
  const isTagAdded = useCallback((tagId: string) => {
    const userTagIds = userTags.map(t => t.id)
    return checkTagAdded(tagId, userTagIds)
  }, [userTags])

  // 获取标签权重
  const getTagWeight = useCallback((tagId: string) => {
    return userTags.find(t => t.id === tagId)?.weight || 0
  }, [userTags])

  // 添加标签
  const handleAddTag = useCallback(async (tag: Tag) => {
    try {
      const newTag = await addUserTag(tag.id, 1)
      onUpdate([...userTags, newTag])
      Taro.showToast({ title: '添加成功', icon: 'success' })
    } catch (error) {
      console.error('Failed to add tag:', error)
      Taro.showToast({ title: '添加失败', icon: 'none' })
    }
  }, [userTags, onUpdate])

  // 删除标签
  const handleRemoveTag = useCallback(async (tagId: string) => {
    try {
      await removeUserTag(tagId)
      onUpdate(userTags.filter(t => t.id !== tagId))
      Taro.showToast({ title: '删除成功', icon: 'success' })
    } catch (error) {
      console.error('Failed to remove tag:', error)
      Taro.showToast({ title: '删除失败', icon: 'none' })
    }
  }, [userTags, onUpdate])

  // 更新权重
  const handleUpdateWeight = useCallback(async (tagId: string, delta: number) => {
    const currentWeight = getTagWeight(tagId)
    const newWeight = calculateNewWeight(currentWeight, delta)
    
    if (newWeight === currentWeight) return

    try {
      await updateTagWeight(tagId, newWeight)
      onUpdate(userTags.map(t => 
        t.id === tagId ? { ...t, weight: newWeight } : t
      ))
    } catch (error) {
      console.error('Failed to update weight:', error)
      Taro.showToast({ title: '更新失败', icon: 'none' })
    }
  }, [userTags, getTagWeight, onUpdate])

  return {
    // 状态
    allTags,
    searchKeyword,
    searchResults,
    loading,
    activeCategory,
    categories,
    displayTags,
    
    // 方法
    setSearchKeyword,
    setActiveCategory,
    isTagAdded,
    getTagWeight,
    handleAddTag,
    handleRemoveTag,
    handleUpdateWeight,
  }
}
