/**
 * 标签Mock数据
 */

import type { Tag, TagWithWeight } from '@/types'

const mockTagsData: Tag[] = [
  // 影视
  { id: 'horror-movie', name: '恐怖电影', category: '影视', count: 1234 },
  { id: 'suspense-movie', name: '悬疑电影', category: '影视', count: 2345 },
  { id: 'sci-fi-movie', name: '科幻片', category: '影视', count: 3456 },
  { id: 'classic-hk-movie', name: '经典港片', category: '影视', count: 1567 },
  { id: 'japanese-drama', name: '日剧', category: '影视', count: 2678 },
  
  // 音乐
  { id: 'kpop', name: 'KPOP', category: '音乐', count: 5678 },
  { id: 'jpop', name: 'JPOP', category: '音乐', count: 4567 },
  { id: 'classical', name: '古典', category: '音乐', count: 1234 },
  { id: 'rock', name: '摇滚', category: '音乐', count: 3456 },
  { id: 'folk', name: '民谣', category: '音乐', count: 2345 },
  { id: 'electronic', name: '电子', category: '音乐', count: 2789 },
  { id: 'rap', name: '说唱', category: '音乐', count: 3890 },
  { id: 'livehouse', name: 'Livehouse', category: '音乐', count: 1678 },
  
  // 运动
  { id: 'cycling', name: '骑行', category: '运动', count: 2345 },
  { id: 'fitness', name: '健身', category: '运动', count: 4567 },
  { id: 'running', name: '跑步', category: '运动', count: 3456 },
  { id: 'basketball', name: '篮球', category: '运动', count: 2789 },
  { id: 'football', name: '足球', category: '运动', count: 2456 },
  { id: 'climbing', name: '攀岩', category: '运动', count: 1234 },
  { id: 'skateboard', name: '滑板', category: '运动', count: 1567 },
  
  // 动漫游戏
  { id: 'anime', name: '动漫', category: '动漫游戏', count: 5678 },
  { id: 'cosplay', name: 'Cosplay', category: '动漫游戏', count: 2345 },
  { id: 'esports', name: '电竞', category: '动漫游戏', count: 4567 },
  { id: 'moba', name: 'MOBA', category: '动漫游戏', count: 3456 },
  { id: 'fps', name: 'FPS', category: '动漫游戏', count: 2789 },
  { id: 'jrpg', name: 'JRPG', category: '动漫游戏', count: 1678 },
  
  // 阅读
  { id: 'mystery-novel', name: '推理小说', category: '阅读', count: 2345 },
  { id: 'sci-fi-novel', name: '科幻小说', category: '阅读', count: 1890 },
  { id: 'self-growth', name: '成长类', category: '阅读', count: 3456 },
  
  // 摄影
  { id: 'street-photo', name: '街拍', category: '摄影', count: 2345 },
  { id: 'portrait', name: '人像', category: '摄影', count: 3456 },
  { id: 'landscape', name: '风光', category: '摄影', count: 2789 },
  { id: 'film-camera', name: '胶片', category: '摄影', count: 1567 },
  
  // 美食
  { id: 'coffee', name: '咖啡', category: '美食', count: 4567 },
  { id: 'baking', name: '烘焙', category: '美食', count: 2345 },
  { id: 'food-explore', name: '探店', category: '美食', count: 3456 },
  
  // 旅行
  { id: 'city-walk', name: '城市漫游', category: '旅行', count: 2789 },
  { id: 'hiking', name: '徒步', category: '旅行', count: 2345 },
  { id: 'backpacker', name: '背包客', category: '旅行', count: 1678 },
  
  // 数码
  { id: 'mechanical-keyboard', name: '机械键盘', category: '数码', count: 2345 },
  { id: 'headphone', name: '耳机', category: '数码', count: 3456 },
  { id: 'camera-gear', name: '影像器材', category: '数码', count: 1890 },
]

/**
 * 获取标签列表
 */
export function mockFetchTags(params?: { category?: string; keyword?: string }): Promise<Tag[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let result = [...mockTagsData]
      
      if (params?.category) {
        result = result.filter(tag => tag.category === params.category)
      }
      
      if (params?.keyword) {
        const keyword = params.keyword.toLowerCase()
        result = result.filter(tag => 
          tag.name.toLowerCase().includes(keyword) || 
          tag.id.toLowerCase().includes(keyword)
        )
      }
      
      resolve(result)
    }, 300)
  })
}

/**
 * 添加用户标签
 */
export function mockAddUserTag(tagId: string, weight: number): Promise<TagWithWeight> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: tagId,
        weight: weight,
      })
    }, 300)
  })
}

/**
 * 更新标签权重
 */
export function mockUpdateTagWeight(tagId: string, weight: number): Promise<TagWithWeight> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: tagId,
        weight: weight,
      })
    }, 300)
  })
}

/**
 * 删除用户标签
 */
export function mockRemoveUserTag(tagId: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve()
    }, 300)
  })
}
