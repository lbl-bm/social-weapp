import type { TagItem, SelectedTag } from '../domain/TagSelectDomain'
import { get, put, API_BASE_URL } from '@/services/api'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const MOCK_CATEGORIES = [
  '影视','音乐','运动','明星','动漫','游戏','书籍','旅行','美食','摄影','二次元','科幻与奇幻','学习与考试','职场与技能','数码与硬件','汽车与机车','宠物与自然','艺术与设计'
]

function generateMockTags(): TagItem[] {
  const mock: TagItem[] = []
  let id = 1
  for (const cat of MOCK_CATEGORIES) {
    for (let i = 1; i <= 6; i++) {
      mock.push({ id: String(id++), name: `${cat}${i}`, category: cat })
    }
  }
  return mock
}

export async function fetchTags(): Promise<TagItem[]> {
  const useMock = API_BASE_URL.includes('localhost') || process.env.NODE_ENV !== 'production'
  
  if (useMock) {
    await delay(300)
    return generateMockTags()
  }

  try {
    const response = await get<{ tags: TagItem[] }>('/v1/tags')
    return response.tags || []
  } catch (error) {
    console.warn('API调用失败，使用mock数据:', error)
    await delay(300)
    return generateMockTags()
  }
}

export async function updateUserTags(tags: SelectedTag[]): Promise<{ tags: SelectedTag[] }> {
  const useMock = API_BASE_URL.includes('localhost') || process.env.NODE_ENV !== 'production'
  
  if (useMock) {
    await delay(300)
    return { tags }
  }

  try {
    const response = await put<{ tags: SelectedTag[] }>('/v1/user/me', { tags })
    return response
  } catch (error) {
    console.warn('API调用失败，使用mock数据:', error)
    await delay(300)
    return { tags }
  }
}