/**
 * UnifiedEditModal - 统一编辑模态框
 * 支持墙纸、心情动态、待办事项的创建和编辑
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text, Image, Picker, Textarea } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AtInput, AtButton, AtForm } from 'taro-ui'
import type { PosterItem, TodoItem } from '@/modules/profile/types'
import './index.scss'

// 模态框类型
export type ModalType = 'poster' | 'mood' | 'todo'
export type ModalMode = 'create' | 'edit'

// 心情动态数据
export interface MoodData {
  id?: string
  title?: string
  text: string
  durationHours?: number
  useLocation?: boolean
  scope?: 'activity' | 'topic' | 'profile'
  date?: string
}

// 发布范围选项
const SCOPE_OPTIONS = [
  { key: 'activity' as const, label: '活动墙' },
  { key: 'topic' as const, label: '话题墙' },
  { key: 'profile' as const, label: '个人空间' },
]

// 持续时间选项
const DURATION_OPTIONS = ['30分钟', '1小时', '2小时', '4小时', '8小时', '24小时']
const DURATION_HOURS_MAP = [0.5, 1, 2, 4, 8, 24]

type Props = {
  open: boolean
  type: ModalType
  mode: ModalMode
  data?: PosterItem | TodoItem | MoodData | null
  onClose: () => void
  onSubmit: (data: any) => void
}

export default function UnifiedEditModal({ open, type, mode, data, onClose, onSubmit }: Props) {
  // 编辑态：自动聚焦（仅在 edit 时启用，避免 create 打开就抢焦点导致键盘跳动）
  const focusKey = useMemo(() => {
    if (!open || mode !== 'edit') return ''
    if (type === 'poster') return 'posterTitle'
    if (type === 'mood') return 'moodText'
    return 'todoText'
  }, [open, mode, type])

  const [focusTick, setFocusTick] = useState(0)

  // 墙纸表单
  const [posterTitle, setPosterTitle] = useState('')
  const [posterMood, setPosterMood] = useState('')
  const [posterTopic, setPosterTopic] = useState('')
  const [posterImage, setPosterImage] = useState('')
  
  // 心情动态表单
  const [moodTitle, setMoodTitle] = useState('')
  const [moodText, setMoodText] = useState('')
  const [moodDurationIdx, setMoodDurationIdx] = useState(1)
  const [moodScope, setMoodScope] = useState<'activity' | 'topic' | 'profile'>('activity')
  const [moodUseLocation, setMoodUseLocation] = useState(false)
  
  // 待办表单
  const [todoText, setTodoText] = useState('')
  const [todoRoute, setTodoRoute] = useState('')

  // 当数据变化时，更新表单
  useEffect(() => {
    if (!data) {
      // 重置所有表单
      setPosterTitle('')
      setPosterMood('')
      setPosterTopic('')
      setPosterImage('')
      setMoodTitle('')
      setMoodText('')
      setMoodDurationIdx(1)
      setMoodScope('activity')
      setMoodUseLocation(false)
      setTodoText('')
      setTodoRoute('')
      return
    }

    if (type === 'poster' && mode === 'edit') {
      const poster = data as PosterItem
      setPosterTitle(poster.title || '')
      setPosterMood(poster.mood || '')
      setPosterTopic(poster.topic || '')
      setPosterImage(poster.cover || '')
    } else if (type === 'mood' && mode === 'edit') {
      const mood = data as MoodData
      setMoodTitle(mood.title || '')
      setMoodText(mood.text || '')
      setMoodScope(mood.scope || 'activity')
      setMoodUseLocation(mood.useLocation || false)
      // 根据小时数找到对应的索引
      if (mood.durationHours) {
        const idx = DURATION_HOURS_MAP.indexOf(mood.durationHours)
        setMoodDurationIdx(idx >= 0 ? idx : 1)
      }
    } else if (type === 'todo' && mode === 'edit') {
      const todo = data as TodoItem
      setTodoText(todo.text || '')
      setTodoRoute(todo.route || '')
    }
  }, [data, type, mode])

  // 打开编辑态时触发一次 focus（通过 tick 重新渲染触发 focus props）
  useEffect(() => {
    if (!open || mode !== 'edit') return
    const t = setTimeout(() => setFocusTick((x) => x + 1), 0)
    return () => clearTimeout(t)
  }, [open, mode, type])

  // 选择图片
  const chooseImage = useCallback(() => {
    Taro.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        setPosterImage(res.tempFilePaths[0])
      },
    })
  }, [])

  // 提交表单
  const handleSubmit = useCallback(() => {
    if (type === 'poster') {
      if (!posterTitle.trim() && !posterMood.trim()) {
        Taro.showToast({ title: '请输入标题或心情', icon: 'none' })
        return
      }
      onSubmit({
        title: posterTitle.trim(),
        mood: posterMood.trim(),
        topic: posterTopic.trim() || undefined,
        cover: posterImage || undefined,
      })
    } else if (type === 'mood') {
      if (!moodText.trim()) {
        Taro.showToast({ title: '请输入心情内容', icon: 'none' })
        return
      }
      onSubmit({
        title: moodTitle.trim() || undefined,
        text: moodText.trim(),
        durationHours: DURATION_HOURS_MAP[moodDurationIdx],
        scope: moodScope,
        useLocation: moodUseLocation,
      })
    } else if (type === 'todo') {
      if (!todoText.trim()) {
        Taro.showToast({ title: '请输入待办内容', icon: 'none' })
        return
      }
      onSubmit({
        text: todoText.trim(),
        route: todoRoute.trim() || undefined,
      })
    }
  }, [type, posterTitle, posterMood, posterTopic, posterImage, moodTitle, moodText, moodDurationIdx, moodScope, moodUseLocation, todoText, todoRoute, onSubmit])

  // 阻止遮罩层点击穿透
  const handleMaskClick = useCallback((e: any) => {
    e.stopPropagation()
    onClose()
  }, [onClose])

  // 内容区域阻止冒泡
  const handleContentClick = useCallback((e: any) => {
    e.stopPropagation()
  }, [])

  if (!open) return null

  // 获取标题
  const getTitle = () => {
    if (mode === 'create') {
      if (type === 'poster') return '发布墙纸'
      if (type === 'mood') return '发布心情'
      if (type === 'todo') return '新建待办'
    } else {
      if (type === 'poster') return '编辑墙纸'
      if (type === 'mood') return '编辑心情'
      if (type === 'todo') return '编辑待办'
    }
  }

  return (
    <View className="unified-edit-modal" catchMove>
      <View className="uem-mask" onClick={handleMaskClick} />
      <View className="uem-content" onClick={handleContentClick}>
        <View className="uem-header">
          <Text className="uem-title">{getTitle()}</Text>
          <View className="uem-close" onClick={onClose}>
            <Text>×</Text>
          </View>
        </View>

        <View className="uem-body">
          <AtForm>
          {/* 墙纸表单 */}
          {type === 'poster' && (
            <>
              <View className="uem-form-item">
                <Text className="uem-label">标题</Text>
                  <AtInput
                    key={`posterTitle-${focusTick}`}
                    name="posterTitle"
                    type="text"
                    placeholder="请输入标题"
                  value={posterTitle}
                    onChange={(val) => setPosterTitle(val as string)}
                    border={false}
                    focus={focusKey === 'posterTitle'}
                />
              </View>

              <View className="uem-form-item">
                <Text className="uem-label">心情</Text>
                <View className="uem-textarea-wrap">
                  <Textarea
                    key={`posterMood-${focusTick}`}
                    className="uem-textarea"
                    fixed
                    value={posterMood}
                    maxlength={200}
                    placeholder="分享你的心情..."
                    onInput={(e) => setPosterMood((e as any)?.detail?.value ?? '')}
                    focus={focusKey === 'posterMood'}
                  />
                  <Text className="uem-counter">{`${posterMood.length}/200`}</Text>
                </View>
              </View>

              {/* 编辑态精简：话题/封面放到创建态，避免编辑时信息噪音 */}
              {mode === 'create' && (
                <>
              <View className="uem-form-item">
                <Text className="uem-label">话题（可选）</Text>
                  <AtInput
                    name="posterTopic"
                    type="text"
                    placeholder="添加话题标签"
                  value={posterTopic}
                    onChange={(val) => setPosterTopic(val as string)}
                    border={false}
                />
              </View>

              <View className="uem-form-item">
                <Text className="uem-label">封面图片</Text>
                <View className="uem-image-upload" onClick={chooseImage}>
                  {posterImage ? (
                    <Image className="uem-image-preview" src={posterImage} mode="aspectFill" />
                  ) : (
                    <View className="uem-image-placeholder">
                      <Text className="uem-icon">+</Text>
                      <Text className="uem-hint">添加图片</Text>
                    </View>
                  )}
                </View>
              </View>
                </>
              )}
            </>
          )}

          {/* 心情动态表单 */}
          {type === 'mood' && (
            <>
              {mode === 'create' && (
              <View className="uem-form-item">
                <Text className="uem-label">标题（可选）</Text>
                  <AtInput
                    name="moodTitle"
                    type="text"
                    placeholder="输入标题"
                  value={moodTitle}
                    onChange={(val) => setMoodTitle(val as string)}
                    border={false}
                />
              </View>
              )}

              <View className="uem-form-item">
                <Text className="uem-label">心情内容</Text>
                <View className="uem-textarea-wrap">
                  <Textarea
                    key={`moodText-${focusTick}`}
                    className="uem-textarea"
                    fixed
                    value={moodText}
                    maxlength={200}
                    placeholder="此刻的心情是..."
                    onInput={(e) => setMoodText((e as any)?.detail?.value ?? '')}
                    focus={focusKey === 'moodText'}
                  />
                  <Text className="uem-counter">{`${moodText.length}/200`}</Text>
                </View>
              </View>

              {/* 编辑态精简：持续时间/范围不常改，减少编辑噪音 */}
              {mode === 'create' && (
                <>
              <View className="uem-form-item">
                <Text className="uem-label">持续时间</Text>
                <Picker
                  mode="selector"
                  range={DURATION_OPTIONS}
                  value={moodDurationIdx}
                  onChange={(e) => setMoodDurationIdx(Number(e.detail.value))}
                >
                  <View className="uem-picker">
                    <Text className="uem-picker-text">{DURATION_OPTIONS[moodDurationIdx]}</Text>
                    <Text className="uem-picker-arrow">▼</Text>
                  </View>
                </Picker>
              </View>

              <View className="uem-form-item">
                <Text className="uem-label">发布范围</Text>
                <View className="uem-scope-selector">
                  {SCOPE_OPTIONS.map((opt) => (
                    <View
                      key={opt.key}
                      className={moodScope === opt.key ? 'uem-chip active' : 'uem-chip'}
                      onClick={() => setMoodScope(opt.key)}
                    >
                      <Text>{opt.label}</Text>
                    </View>
                  ))}
                </View>
              </View>
                </>
              )}
            </>
          )}

          {/* 待办表单 */}
          {type === 'todo' && (
            <>
              <View className="uem-form-item">
                <Text className="uem-label">待办内容</Text>
                  <AtInput
                    key={`todoText-${focusTick}`}
                    name="todoText"
                    type="text"
                    placeholder="请输入待办内容"
                  value={todoText}
                    onChange={(val) => setTodoText(val as string)}
                    border={false}
                    focus={focusKey === 'todoText'}
                />
              </View>

              {/* 编辑态精简：路线放到创建态 */}
              {mode === 'create' && (
              <View className="uem-form-item">
                <Text className="uem-label">路线（可选）</Text>
                  <AtInput
                    name="todoRoute"
                    type="text"
                    placeholder="添加路线信息"
                  value={todoRoute}
                    onChange={(val) => setTodoRoute(val as string)}
                    border={false}
                />
              </View>
              )}
            </>
          )}
          </AtForm>
        </View>

        <View className="uem-footer">
          <AtButton 
            type="secondary" 
            onClick={onClose}
            customStyle={{flex: 1}}
          >
            取消
          </AtButton>
          <AtButton 
            type="primary" 
            onClick={handleSubmit}
            customStyle={{flex: 1}}
          >
            {mode === 'create' ? '发布' : '保存'}
          </AtButton>
        </View>
      </View>
    </View>
  )
}
