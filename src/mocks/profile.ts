import type { ProfileMe } from '@/modules/profile/types'

export function mockFetchProfileMe(): ProfileMe {
  return {
    id: 'me',
    nickname: '匿名用户',
    avatar: '',
    city: '未知城市',
    intro: '这个人很神秘，什么都没有留下',
    interests: ['摄影', '旅行', '音乐'],
    tags: [
      { id: '摄影', weight: 3 },
      { id: '旅行', weight: 2 },
      { id: '音乐', weight: 1 },
    ],
  }
}

export function mockUpdateProfileMe(payload: Partial<ProfileMe>): ProfileMe {
  const current = mockFetchProfileMe()
  return {
    ...current,
    ...payload,
    id: current.id,
  }
}
