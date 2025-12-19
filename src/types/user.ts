/**
 * 用户相关类型定义
 */

import type { UserBasic, PrivacyScope } from './common'

/**
 * 用户完整信息
 */
export interface User extends UserBasic {
  city?: string
  intro?: string
  tags?: TagWithWeight[]
  interests?: string[]
  privacy?: PrivacyScope
  profileCompletion?: number
}

/**
 * 带权重的标签
 */
export interface TagWithWeight {
  id: string
  weight: number
}

/**
 * 标签
 */
export interface Tag {
  id: string
  name: string
  category?: string
  count?: number
}

/**
 * 用户画像
 */
export interface UserProfile extends User {
  selfCognition?: string[]
  aspirations?: string[]
  timeline?: MoodTimeline[]
}

/**
 * 心情时间线
 */
export interface MoodTimeline {
  date: string
  mood: string
  score?: number
}

/**
 * 用户设置
 */
export interface UserSettings {
  // 通知设置
  notifyLike: boolean
  notifyComment: boolean
  notifyFollow: boolean
  
  // 隐私设置
  privacyFriendsOnly: boolean
  privacyAnonymous: boolean
  
  // 功能设置
  locationEnabled: boolean
  
  // 信息流权重
  feedWeight?: number
}
