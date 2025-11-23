import { get, put } from '@/services/api'

export type ProfileMe = {
  id: string
  nickname: string
  avatar: string
  city?: string
  intro?: string
  interests?: string[]
  tags?: { id: string; weight: number }[]
}

export async function fetchProfileMe(): Promise<ProfileMe> {
  try {
    const resp = await get<ProfileMe>('/v1/profile/me')
    if (resp && resp.id) return resp
  } catch {}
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

export async function updateProfileMe(payload: Partial<ProfileMe>): Promise<ProfileMe> {
  try {
    const resp = await put<ProfileMe>('/v1/profile/me', payload)
    if (resp && resp.id) return resp
  } catch {}
  return {
    id: 'me',
    nickname: payload.nickname || '匿名用户',
    avatar: payload.avatar || '',
    city: payload.city,
    intro: payload.intro,
    interests: payload.interests || ['摄影', '旅行'],
    tags: payload.tags || [{ id: '摄影', weight: 3 }],
  }
}