import type { ActivitiesResponse, Banner, TagItem, Topic, HotSearchItem } from '../domain/ActivitiesDomain'
import { get, API_BASE_URL } from '@/services/api'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function generateMockHotSearches(): HotSearchItem[] {
  return [
    { id: 'hot-1', keyword: '摄影大赛', rank: 1, hot: true },
    { id: 'hot-2', keyword: '旅行攻略', rank: 2, hot: true },
    { id: 'hot-3', keyword: '美食探店', rank: 3 },
    { id: 'hot-4', keyword: '编程技巧', rank: 4 },
    { id: 'hot-5', keyword: '运动健身', rank: 5 },
  ]
}

function generateMockBanners(): Banner[] {
  return [
    {
      id: 'banner-1',
      title: '春季摄影大赛',
      image: '',
      type: 'activity',
      link: '/pages/activity/detail?id=banner-1',
    },
    {
      id: 'banner-2',
      title: '旅行分享会',
      image: '',
      type: 'activity',
      link: '/pages/activity/detail?id=banner-2',
    },
  ]
}

function generateMockHotTags(): TagItem[] {
  return [
    { id: 'tag-1', name: '摄影', category: '艺术', description: '分享摄影技巧和作品', postCount: 1234 },
    { id: 'tag-2', name: '旅行', category: '生活', description: '记录旅途中的美好', postCount: 987 },
    { id: 'tag-3', name: '美食', category: '生活', description: '发现身边的美食', postCount: 856 },
    { id: 'tag-4', name: '编程', category: '科技', description: '技术交流与分享', postCount: 654 },
    { id: 'tag-5', name: '运动', category: '健康', description: '运动健身心得', postCount: 543 },
    { id: 'tag-6', name: '音乐', category: '艺术', description: '音乐分享与讨论', postCount: 432 },
    { id: 'tag-7', name: '电影', category: '娱乐', description: '电影推荐与影评', postCount: 321 },
    { id: 'tag-8', name: '读书', category: '文化', description: '读书笔记与分享', postCount: 210 },
  ]
}

function generateMockRecommendedTopics(): Topic[] {
  return [
    {
      id: 'topic-1',
      name: '摄影技巧',
      description: '分享摄影心得和技巧',
      cover: '',
      postCount: 1234,
      followerCount: 5678,
    },
    {
      id: 'topic-2',
      name: '旅行攻略',
      description: '目的地与路线分享',
      cover: '',
      postCount: 987,
      followerCount: 3456,
    },
    {
      id: 'topic-3',
      name: '编程问答',
      description: '前端/后端交流',
      cover: '',
      postCount: 856,
      followerCount: 2345,
    },
    {
      id: 'topic-4',
      name: '美食探店',
      description: '发现城市美食',
      cover: '',
      postCount: 654,
      followerCount: 1234,
    },
  ]
}

export async function fetchActivities(): Promise<ActivitiesResponse> {
  const useMock = true

  if (useMock) {
    await delay(300)
    return {
      hotSearches: generateMockHotSearches(),
      banners: generateMockBanners(),
      hotTags: generateMockHotTags(),
      recommendedTopics: generateMockRecommendedTopics(),
    }
  }

  try {
    const response = await get<ActivitiesResponse>('/v1/activities')
    if (!response || !response.hotSearches || !response.banners || !response.hotTags || !response.recommendedTopics) {
      throw new Error('API返回数据格式错误')
    }
    return response
  } catch (error) {
    console.warn('API调用失败，使用mock数据:', error)
    await delay(300)
    return {
      hotSearches: generateMockHotSearches(),
      banners: generateMockBanners(),
      hotTags: generateMockHotTags(),
      recommendedTopics: generateMockRecommendedTopics(),
    }
  }
}

