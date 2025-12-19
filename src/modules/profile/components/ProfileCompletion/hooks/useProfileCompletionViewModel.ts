/**
 * ProfileCompletion ViewModel 层
 * 负责状态管理和业务逻辑调用
 */

import { useCallback, useMemo } from 'react'
import Taro from '@tarojs/taro'
import { calculateProfileCompletion, getProfileCompletionLevel, getProfileSuggestions } from '@/utils'
import type { ProfileCompletionProps, ProfileCompletionViewModel } from '../types'

export default function useProfileCompletionViewModel(
  props: ProfileCompletionProps
): ProfileCompletionViewModel {
  const { profile } = props

  // 计算完成度
  const completion = useMemo(() => {
    return calculateProfileCompletion(profile)
  }, [profile])

  // 获取等级信息
  const level = useMemo(() => {
    return getProfileCompletionLevel(completion)
  }, [completion])

  // 获取建议列表
  const suggestions = useMemo(() => {
    return getProfileSuggestions(profile)
  }, [profile])

  // 显示建议弹窗
  const handleShowSuggestions = useCallback(() => {
    const content = suggestions.length > 0 
      ? suggestions.join('\n') 
      : '你的画像已经很完整了！'
    
    Taro.showModal({
      title: '完善建议',
      content,
      showCancel: false,
    })
  }, [suggestions])

  return {
    completion,
    level,
    suggestions,
    handleShowSuggestions,
  }
}
