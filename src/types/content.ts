/**
 * 内容相关类型定义
 */

import type { UserBasic, CounterStats, Timestamps, ContentStatus, PrivacyScope } from './common'

/**
 * 墙纸
 */
export interface Poster extends Timestamps {
  id: string
  author: UserBasic
  title?: string
  mood?: string
  cover?: string
  images?: string[]
  topic?: string
  topicId?: string
  date: string
  status?: ContentStatus
  privacy?: PrivacyScope
  counters: CounterStats
}

/**
 * TodoList项
 */
export interface TodoItem extends Timestamps {
  id: string
  author?: UserBasic
  text: string
  route?: string
  date: string
  status?: 'today' | 'archived'
  counters: CounterStats
}

/**
 * 心情动态
 */
export interface Mood extends Timestamps {
  id: string
  author: UserBasic
  title?: string
  text: string
  durationHours?: number
  useLocation?: boolean
  location?: string
  scope?: 'activity' | 'topic' | 'profile'
  date: string
  status?: ContentStatus
  counters: CounterStats
}

/**
 * 话题
 */
export interface Topic extends Timestamps {
  id: string
  name: string
  description?: string
  cover?: string
  category?: string
  stats: {
    posts: number
    followers: number
    activity?: number
  }
}

/**
 * 运营活动
 */
export interface Campaign extends Timestamps {
  id: string
  title: string
  description: string
  banner?: string
  body?: string[]
  tips?: string[]
  timeline?: CampaignTimeline[]
  tag?: string
  ctaText?: string
  heat?: number
  reward?: string
}

/**
 * 活动时间线
 */
export interface CampaignTimeline {
  title: string
  desc: string
  date?: string
}
