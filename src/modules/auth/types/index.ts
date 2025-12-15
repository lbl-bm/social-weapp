import type { UserInfo } from '@/store/slices/userSlice'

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
