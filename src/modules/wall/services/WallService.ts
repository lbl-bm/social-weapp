// Wall 模块的服务层：负责与后端API交互
import { WishCard, WishTag } from '../domain/WallDomain'
import { get, post } from '../../../../services/api'

// 模拟API请求延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// 获取心愿墙列表
export async function fetchWishCards(page: number = 1, pageSize: number = 20): Promise<{data: WishCard[], total: number}> {
  try {
    // 这里应该是真实的API调用
    // const response = await get('/wall/cards', { page, pageSize })
    
    // 模拟API调用
    await delay(500)
    
    // 返回mock数据
    return {
      data: [],
      total: 0
    }
  } catch (error) {
    console.error('获取心愿墙列表失败:', error)
    throw error
  }
}

// 发布心愿
export async function publishWish(content: string, tags: string[]): Promise<WishCard> {
  try {
    // 这里应该是真实的API调用
    // const response = await post('/wall/publish', { content, tags })
    
    // 模拟API调用
    await delay(500)
    
    // 返回mock数据
    return {
      id: Date.now().toString(),
      content,
      tags,
      author: '当前用户',
      avatar: 'https://picsum.photos/100/100?random=99',
      likeCount: 0,
      commentCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    }
  } catch (error) {
    console.error('发布心愿失败:', error)
    throw error
  }
}

// 点赞心愿
export async function likeWish(wishId: string): Promise<{success: boolean}> {
  try {
    // 这里应该是真实的API调用
    // const response = await post(`/wall/${wishId}/like`)
    
    // 模拟API调用
    await delay(300)
    
    return { success: true }
  } catch (error) {
    console.error('点赞失败:', error)
    throw error
  }
}

// 获取热门标签
export async function fetchHotTags(): Promise<WishTag[]> {
  try {
    // 这里应该是真实的API调用
    // const response = await get('/wall/tags/hot')
    
    // 模拟API调用
    await delay(300)
    
    // 返回mock数据
    return []
  } catch (error) {
    console.error('获取热门标签失败:', error)
    throw error
  }
}