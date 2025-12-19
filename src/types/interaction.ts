/**
 * 互动相关类型定义
 */

import type { UserBasic, Timestamps, InteractionType } from './common'

/**
 * 评论
 */
export interface Comment extends Timestamps {
  id: string
  postId: string
  author: UserBasic
  text: string
  parentId?: string
  replyTo?: UserBasic
  likes: number
  isLiked?: boolean
  replies?: Comment[]
}

/**
 * 点赞记录
 */
export interface Like extends Timestamps {
  id: string
  targetId: string
  targetType: 'post' | 'comment'
  user: UserBasic
}

/**
 * 合拍记录
 */
export interface Cofit extends Timestamps {
  id: string
  targetId: string
  user: UserBasic
}

/**
 * 互动统计
 */
export interface InteractionStats {
  type: InteractionType
  count: number
  isActive?: boolean
}

/**
 * 创建评论参数
 */
export interface CreateCommentParams {
  postId: string
  text: string
  parentId?: string
  replyToUserId?: string
}

/**
 * 创建合拍参数
 */
export interface CreateCofitParams {
  id: string
}

/**
 * 点赞参数
 */
export interface CreateLikeParams {
  targetId: string
  targetType: 'post' | 'comment'
}
