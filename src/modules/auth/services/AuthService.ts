// 登录认证服务：负责与后端API交互
import { post } from '@/services/api'
import type { UserInfo } from '@/store/userStore'

// 模拟API请求延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// 登录请求参数
export interface LoginParams {
  code: string
  userInfo?: {
    nickName: string
    avatarUrl: string
  }
}

// 登录响应
export interface LoginResponse {
  token: string
  userInfo: UserInfo
}

// 微信登录
export async function loginWithWechat(params: LoginParams): Promise<LoginResponse> {
  try {
    // 这里应该是真实的API调用
    // const response = await post<LoginResponse>('/v1/auth/login', params)
    
    // 模拟API调用延迟
    await delay(800)
    
    // 模拟登录成功返回MOCK数据
    const mockUserInfo: UserInfo = {
      id: 'user_' + Date.now(),
      nickname: params.userInfo?.nickName || '微信用户',
      avatar: params.userInfo?.avatarUrl || 'https://picsum.photos/200/200?random=1',
      gender: 'other',
      bio: '这个人很懒，什么都没有留下',
      interests: []
    }
    
    const mockToken = 'mock_token_' + Date.now()
    
    return {
      token: mockToken,
      userInfo: mockUserInfo
    }
  } catch (error) {
    console.error('登录失败:', error)
    throw error
  }
}

