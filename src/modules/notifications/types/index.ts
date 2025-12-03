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
