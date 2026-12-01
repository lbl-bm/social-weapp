import river from '@/assets/journal/river.jpg'
import lane from '@/assets/journal/lane.jpg'
import desk from '@/assets/journal/desk.jpg'
import type { NotificationItem } from '@/modules/notifications/types'
import { mockGetNotificationStore } from './comments'

export function mockFetchNotifications(params?: any): Promise<any> {
  const dynamic = mockGetNotificationStore()
  const base: NotificationItem[] = [
    { id: 'n-1', user: 'starryskies23', timeText: '1d', type: 'follow', actionText: '开始关注了你', alt: false },
    { id: 'n-2', user: 'nebulonomad', timeText: '1d', type: 'like_post', actionText: '赞了你的墙纸', thumb: lane },
    { id: 'n-3', user: 'emberecho', timeText: '2d', type: 'like_comment', actionText: '赞了你的评论', quoteText: '生日快乐！！！', alt: false },
    { id: 'n-4', user: 'lunavoyager', timeText: '3d', type: 'save_post', actionText: '收藏了你的墙纸', thumb: desk, alt: true },
    { id: 'n-5', user: 'shadowlynx', timeText: '4d', type: 'comment_post', actionText: '在你的墙纸下发表了评论', quoteText: '九月份我会去，你呢？' },
    { id: 'n-6', user: 'nebulonomad', timeText: '5d', type: 'share_post', actionText: '分享了一条你可能喜欢的内容', thumb: river },
    { id: 'n-7', user: 'lunavoyager', timeText: '5d', type: 'like_comment', actionText: '赞了你的评论', quoteText: '真的太可爱了！！！', alt: false },
  ]

  const items = [...dynamic, ...base]
  return Promise.resolve({
    items,
    hasMore: false,
    total: items.length,
  })
}

export function mockMarkNotificationsRead(params: any): Promise<void> {
  return Promise.resolve()
}

export function mockGetUnreadCount(): Promise<number> {
  const items = mockGetNotificationStore()
  return Promise.resolve(items.length)
}
