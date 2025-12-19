/**
 * ProfileCompletion 组件类型定义
 */

import type { UserProfile } from '@/types'

/**
 * 组件 Props 定义
 */
export type ProfileCompletionProps = {
  profile: Partial<UserProfile>
  onManageTags?: () => void
}

/**
 * 完成度等级信息
 */
export type CompletionLevel = {
  level: string
  color: string
  description: string
}

/**
 * ViewModel 返回值类型
 */
export type ProfileCompletionViewModel = {
  completion: number
  level: CompletionLevel
  suggestions: string[]
  handleShowSuggestions: () => void
}
