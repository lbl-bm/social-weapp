import type { WaterfallItem } from '@/components/WaterfallList/index'

export type DiscoverFeedItem = WaterfallItem

export type FeedItemType = 'user_card' | 'topic' | 'post'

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

export type FeedItem = UserCard | TopicContent | UserPost

export interface DiscoverResponse {
  items: FeedItem[]
  cursor?: string
  hasMore: boolean
}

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
