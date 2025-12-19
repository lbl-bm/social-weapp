/**
 * 用户画像相关工具函数
 */

import type { User, UserProfile } from '@/types'

/**
 * 计算画像完成度
 * 
 * 评分规则：
 * - 基础信息（30分）：头像(5) + 昵称(5) + 城市(5) + 简介(15)
 * - 兴趣标签（40分）：至少3个标签(20) + 标签权重设置(20)
 * - 画像内容（30分）：自我认知(10) + 愿望清单(10) + 情绪时间线(10)
 */
export function calculateProfileCompletion(profile: Partial<UserProfile>): number {
  let score = 0

  // 基础信息（30分）
  if (profile.avatar) score += 5
  if (profile.nickname && profile.nickname !== '匿名用户') score += 5
  if (profile.city) score += 5
  if (profile.intro && profile.intro.length >= 10) {
    score += 15
  } else if (profile.intro && profile.intro.length > 0) {
    score += 8
  }

  // 兴趣标签（40分）
  const tags = profile.tags || []
  if (tags.length >= 3) {
    score += 20
  } else if (tags.length > 0) {
    score += Math.floor((tags.length / 3) * 20)
  }

  // 检查标签权重是否设置
  const hasWeights = tags.some(tag => tag.weight && tag.weight > 1)
  if (hasWeights) {
    score += 20
  } else if (tags.length > 0) {
    score += 10
  }

  // 画像内容（30分）
  if (profile.selfCognition && profile.selfCognition.length > 0) {
    score += 10
  }
  if (profile.aspirations && profile.aspirations.length > 0) {
    score += 10
  }
  if (profile.timeline && profile.timeline.length >= 7) {
    score += 10
  } else if (profile.timeline && profile.timeline.length > 0) {
    score += Math.floor((profile.timeline.length / 7) * 10)
  }

  return Math.min(100, score)
}

/**
 * 获取画像完成度等级
 */
export function getProfileCompletionLevel(completion: number): {
  level: string
  color: string
  description: string
} {
  if (completion >= 90) {
    return {
      level: '完美',
      color: '#52c41a',
      description: '你的画像非常完整，可以获得更多互动机会'
    }
  } else if (completion >= 70) {
    return {
      level: '优秀',
      color: '#1890ff',
      description: '画像完成度很高，继续完善可以解锁更多功能'
    }
  } else if (completion >= 50) {
    return {
      level: '良好',
      color: '#faad14',
      description: '画像基本完整，建议继续补充兴趣标签'
    }
  } else if (completion >= 30) {
    return {
      level: '一般',
      color: '#ff7a45',
      description: '画像还不够完整，完善后可以获得更好的推荐'
    }
  } else {
    return {
      level: '待完善',
      color: '#f5222d',
      description: '请尽快完善画像信息，以便获得更好的体验'
    }
  }
}

/**
 * 获取画像完善建议
 */
export function getProfileSuggestions(profile: Partial<UserProfile>): string[] {
  const suggestions: string[] = []

  if (!profile.avatar) {
    suggestions.push('上传头像，让其他人更容易认识你')
  }

  if (!profile.city) {
    suggestions.push('填写所在城市，发现附近的朋友')
  }

  if (!profile.intro || profile.intro.length < 10) {
    suggestions.push('完善个人简介，介绍一下自己')
  }

  const tags = profile.tags || []
  if (tags.length < 3) {
    suggestions.push(`添加更多兴趣标签（当前${tags.length}/3）`)
  }

  const hasWeights = tags.some(tag => tag.weight && tag.weight > 1)
  if (tags.length >= 3 && !hasWeights) {
    suggestions.push('调整标签权重，让推荐更精准')
  }

  if (!profile.selfCognition || profile.selfCognition.length === 0) {
    suggestions.push('添加自我认知标签，展示真实的自己')
  }

  if (!profile.aspirations || profile.aspirations.length === 0) {
    suggestions.push('添加愿望清单，分享你的目标')
  }

  const timeline = profile.timeline || []
  if (timeline.length < 7) {
    suggestions.push('记录每日心情，建立情绪时间线')
  }

  return suggestions
}
