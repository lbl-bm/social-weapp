import { useEffect, useState, useCallback } from 'react'
import Taro from '@tarojs/taro'
import { fetchActivities } from '../services/ActivitiesService'
import type { Banner, TagItem, HotSearchItem, Topic } from '../domain/ActivitiesDomain'

export default function useActivitiesViewModel() {
  const [hotSearches, setHotSearches] = useState<HotSearchItem[]>([])
  const [banners, setBanners] = useState<Banner[]>([])
  const [hotTags, setHotTags] = useState<TagItem[]>([])
  const [recommendedTopics, setRecommendedTopics] = useState<Topic[]>([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }
      setError(null)

      const response = await fetchActivities()
      console.log('Activities data loaded:', {
        hotSearches: response.hotSearches?.length || 0,
        banners: response.banners?.length || 0,
        hotTags: response.hotTags?.length || 0,
        recommendedTopics: response.recommendedTopics?.length || 0,
      })
      setHotSearches(response.hotSearches || [])
      setBanners(response.banners || [])
      setHotTags(response.hotTags || [])
      setRecommendedTopics(response.recommendedTopics || [])
    } catch (err: any) {
      const message = err?.message || '加载失败，请稍后再试'
      setError(message)
      Taro.showToast({ title: message, icon: 'none' })
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleRefresh = useCallback(() => {
    loadData(true)
  }, [loadData])

  const handleSearchClick = useCallback(() => {
    Taro.navigateTo({ url: '/pages/search/index' })
  }, [])

  const handleHotSearchClick = useCallback((item: HotSearchItem) => {
    Taro.navigateTo({ url: `/pages/search/index?keyword=${item.keyword}` })
  }, [])

  const handleBannerClick = useCallback((banner: Banner) => {
    if (banner.link) {
      Taro.navigateTo({ url: banner.link })
    }
  }, [])

  const handleTagClick = useCallback((tag: TagItem) => {
    Taro.navigateTo({ url: `/pages/tag-detail/index?id=${tag.id}&name=${tag.name}` })
  }, [])

  const handleTopicClick = useCallback((topic: Topic) => {
    Taro.navigateTo({ url: `/pages/topic-detail/index?id=${topic.id}&name=${topic.name}` })
  }, [])

  return {
    hotSearches,
    banners,
    hotTags,
    recommendedTopics,
    loading,
    refreshing,
    error,
    handleRefresh,
    handleSearchClick,
    handleHotSearchClick,
    handleBannerClick,
    handleTagClick,
    handleTopicClick,
  }
}