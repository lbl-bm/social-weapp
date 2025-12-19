/**
 * 通用类型定义
 */

/**
 * 分页请求参数
 */
export interface PaginationParams {
  cursor?: string
  page?: number
  size?: number
}

/**
 * 分页响应
 */
export interface PaginationResponse<T> {
  items: T[]
  cursor?: string
  next_cursor?: string
  hasMore: boolean
  total?: number
}

/**
 * API响应基础结构
 */
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  success?: boolean
}

/**
 * 坐标
 */
export interface Coordinate {
  lat: number
  lng: number
}

/**
 * 用户基础信息
 */
export interface UserBasic {
  id: string
  nickname: string
  avatar: string
}

/**
 * 统计数据
 */
export interface CounterStats {
  likes?: number
  comments?: number
  shares?: number
  views?: number
  cofit?: number
}

/**
 * 时间戳字段
 */
export interface Timestamps {
  createdAt: number
  updatedAt?: number
}

/**
 * 内容状态
 */
export type ContentStatus = 'draft' | 'published' | 'archived' | 'deleted'

/**
 * 隐私范围
 */
export type PrivacyScope = 'public' | 'friends' | 'private'

/**
 * 内容类型
 */
export type ContentType = 'poster' | 'todolist' | 'mood' | 'profile_summary' | 'campaign'

/**
 * 互动类型
 */
export type InteractionType = 'like' | 'comment' | 'cofit' | 'share' | 'follow'
