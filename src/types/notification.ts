/**
 * 通知相关类型定义
 */

import type { UserBasic, Timestamps } from './common'

/**
 * 通知类型
 */
export type NotificationType = 
  | 'like_post'
  | 'like_comment'
  | 'comment_post'
  | 'reply_comment'
  | 'follow'
  | 'cofit'
  | 'system'

/**
 * 通知
 */
export interface Notification extends Timestamps {
  id: string
  type: NotificationType
  actor: UserBasic
  targetId?: string
  targetType?: 'post' | 'comment' | 'user'
  content?: string
  read: boolean
  meta?: Record<string, any>
}

/**
 * 通知分组
 */
export interface NotificationGroup {
  type: NotificationType
  count: number
  items: Notification[]
  latestTime: number
}

/**
 * 标记已读参数
 */
export interface MarkReadParams {
  ids?: string[]
  all?: boolean
}
