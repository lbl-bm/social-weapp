import type { LoginParams, LoginResponse } from '@/modules/auth/types'
import type { UserInfo } from '@/store/slices/userSlice'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function mockLoginWithWechat(params: LoginParams): Promise<LoginResponse> {
  await delay(800)
  const mockUserInfo: UserInfo = {
    id: 'user_' + Date.now(),
    nickname: params.userInfo?.nickName || '微信用户',
    avatar: params.userInfo?.avatarUrl || 'https://picsum.photos/200/200?random=1',
    gender: 'other',
    bio: '这个人很懒，什么都没有留下',
    interests: [],
  }

  const mockToken = 'mock_token_' + Date.now()

  return {
    token: mockToken,
    userInfo: mockUserInfo,
  }
}
