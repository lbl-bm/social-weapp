import type { UserInfo } from '@/store/userStore'

export interface LoginParams {
  code: string
  userInfo?: {
    nickName: string
    avatarUrl: string
  }
}

export interface LoginResponse {
  token: string
  userInfo: UserInfo
}
