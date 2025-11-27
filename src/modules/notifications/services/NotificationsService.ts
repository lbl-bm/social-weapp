import { get } from '@/services/api'

export type NotificationItem = {
  id: string
  user: string
  avatar?: string
  timeText: string
  type: 'follow' | 'like_post' | 'like_comment' | 'save_post' | 'comment_post' | 'share_post'
  actionText: string
  quoteText?: string
  thumb?: string
  alt?: boolean
}

export async function fetchNotifications(params?: { page?: number; size?: number; category?: string }): Promise<NotificationItem[]> {
  try {
    const resp = await get<{ items: NotificationItem[] }>('/v1/notifications', params || {})
    if (resp && Array.isArray(resp.items) && resp.items.length) return resp.items
  } catch {}

  return [
    { id: 'n-1', user: 'starryskies23', timeText: '1d', type: 'follow', actionText: '开始关注了你', alt: false },
    { id: 'n-2', user: 'nebulonomad', timeText: '1d', type: 'like_post', actionText: '赞了你的墙纸', thumb: 'https://picsum.photos/96/96?random=11' },
    { id: 'n-3', user: 'emberecho', timeText: '2d', type: 'like_comment', actionText: '赞了你的评论', quoteText: '生日快乐！！！', alt: false },
    { id: 'n-4', user: 'lunavoyager', timeText: '3d', type: 'save_post', actionText: '收藏了你的墙纸', thumb: 'https://picsum.photos/96/96?random=12', alt: true },
    { id: 'n-5', user: 'shadowlynx', timeText: '4d', type: 'comment_post', actionText: '在你的墙纸下发表了评论', quoteText: '九月份我会去，你呢？' },
    { id: 'n-6', user: 'nebulonomad', timeText: '5d', type: 'share_post', actionText: '分享了一条你可能喜欢的内容', thumb: 'https://picsum.photos/96/96?random=13' },
    { id: 'n-7', user: 'lunavoyager', timeText: '5d', type: 'like_comment', actionText: '赞了你的评论', quoteText: '真的太可爱了！！！', alt: false },
  ]
}

