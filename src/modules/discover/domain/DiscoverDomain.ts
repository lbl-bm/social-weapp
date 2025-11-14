// 信息流内容类型
export type FeedItemType = 'user_card' | 'topic' | 'post'

// 用户卡片
export interface UserCard {
  type: 'user_card'
  id: string
  user: {
    id: string
    nickname: string
    avatar: string
    city?: string
    intro?: string
    tags?: { id: string; name: string }[]
  }
}

// 话题内容
export interface TopicContent {
  type: 'topic'
  id: string
  topic: {
    id: string
    name: string
    description?: string
  }
  author: {
    id: string
    nickname: string
    avatar: string
  }
  content: string
  images?: string[]
  ts: number
}

// 用户动态
export interface UserPost {
  type: 'post'
  id: string
  author: {
    id: string
    nickname: string
    avatar: string
  }
  text: string
  images?: string[]
  tags?: { id: string; name: string }[]
  counters: {
    likes: number
    comments: number
    shares: number
  }
  ts: number
}

// 信息流项
export type FeedItem = UserCard | TopicContent | UserPost

// 分页响应
export interface DiscoverResponse {
  items: FeedItem[]
  cursor?: string
  hasMore: boolean
}

// 格式化时间
export function formatTime(ts: number): string {
  const now = Date.now()
  const diff = now - ts
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes} min ago`
  if (hours < 24) return `${hours} hrs ago`
  if (days < 7) return `${days}d ago`
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

