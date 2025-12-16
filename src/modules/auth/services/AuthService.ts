// 登录认证服务：负责与后端API交互
import { post } from '@/services/api'
import type { LoginParams, LoginResponse } from '../types'
import { USE_MOCK } from '@/config'
import { mockLoginWithWechat } from '@/mocks'

export async function loginWithWechat(params: LoginParams): Promise<LoginResponse> {
  if (USE_MOCK) {
    return mockLoginWithWechat(params)
  }

  return post<LoginResponse>('/v1/auth/login', params)
}

