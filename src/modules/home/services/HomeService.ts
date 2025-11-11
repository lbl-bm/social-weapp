// Home 模块的服务层：负责与后端API交互
import { InterestTag, UserCard } from '../model/HomeModel'

// 模拟API请求延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// 获取首页数据的服务
export async function fetchHomeData() {
  // 这里应该是真实的API调用
  await delay(300)
  // 返回mock数据或API响应
  return {
    success: true,
    data: null
  }
}

// 搜索用户服务
export async function searchUsers(keyword: string): Promise<UserCard[]> {
  // 这里应该是真实的API调用
  await delay(300)
  // 返回mock数据或API响应
  return []
}

// 根据兴趣标签筛选用户
export async function filterUsersByInterest(interestId: string): Promise<UserCard[]> {
  // 这里应该是真实的API调用
  await delay(300)
  // 返回mock数据或API响应
  return []
}