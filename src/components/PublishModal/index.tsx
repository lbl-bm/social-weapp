/**
 * PublishModal - 全新的发布模态框
 * 完全使用原生组件，避免任何第三方UI库可能引入的问题
 */
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, Image, Picker, Input, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import NativeTextarea from '@/components/NativeTextarea'
import Toggle from '@/components/common/Toggle'
import './index.scss'

export type PublishType = 'poster' | 'mood' | 'todo'

type Props = {
  open: boolean
  type: PublishType
  onClose: () => void
  onSubmit: (data: any) => void
  submitting?: boolean
  initialData?: any // 用于编辑模式
}

export default function PublishModal({ open, type, onClose, onSubmit, submitting, initialData }: Props) {
  // 墙纸表单
  const [posterTitle, setPosterTitle] = useState('')
  const [posterMood, setPosterMood] = useState('')
  const [posterTopic, setPosterTopic] = useState('')
  const [posterImage, setPosterImage] = useState('')
  const [posterUseLocation, setPosterUseLocation] = useState(false)
  const [posterLocation, setPosterLocation] = useState('')

  // 心情动态表单
  const [moodTitle, setMoodTitle] = useState('')
  const [moodText, setMoodText] = useState('')
  const [moodDurationIdx, setMoodDurationIdx] = useState(1)
  const [moodScope, setMoodScope] = useState<'activity' | 'topic' | 'profile'>('profile')
  const [moodUseLocation, setMoodUseLocation] = useState(false)
  const [moodLocation, setMoodLocation] = useState('')

  // 待办表单
  const [todoText, setTodoText] = useState('')
  const [todoRoute, setTodoRoute] = useState('')

  const DURATION_OPTIONS = ['30分钟', '1小时', '2小时', '4小时', '8小时', '24小时']
  const DURATION_HOURS_MAP = [0.5, 1, 2, 4, 8, 24]
  const SCOPE_OPTIONS = [
    { key: 'activity' as const, label: '活动墙' },
    { key: 'topic' as const, label: '话题墙' },
    { key: 'profile' as const, label: '个人空间' },
  ]

  // 初始化或重置表单
  useEffect(() => {
    if (open && initialData) {
      // 编辑模式：加载初始数据
      if (type === 'poster') {
        setPosterTitle(initialData.title || '')
        setPosterMood(initialData.mood || '')
        setPosterTopic(initialData.topic || '')
        setPosterImage(initialData.cover || '')
      } else if (type === 'mood') {
        setMoodTitle(initialData.title || '')
        setMoodText(initialData.text || '')
        setMoodScope(initialData.scope || 'profile')
        setMoodUseLocation(initialData.useLocation || false)
        if (initialData.durationHours) {
          const idx = DURATION_HOURS_MAP.indexOf(initialData.durationHours)
          setMoodDurationIdx(idx >= 0 ? idx : 1)
        }
      } else if (type === 'todo') {
        setTodoText(initialData.text || '')
        setTodoRoute(initialData.route || '')
      }
    } else if (!open) {
      // 关闭时重置表单
      setPosterTitle('')
      setPosterMood('')
      setPosterTopic('')
      setPosterImage('')
      setPosterUseLocation(false)
      setPosterLocation('')
      setMoodTitle('')
      setMoodText('')
      setMoodDurationIdx(1)
      setMoodScope('profile')
      setMoodUseLocation(false)
      setMoodLocation('')
      setTodoText('')
      setTodoRoute('')
    }
  }, [open, initialData, type, DURATION_HOURS_MAP])

  // 选择图片
  const chooseImage = useCallback(() => {
    Taro.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        if (res.tempFilePaths && res.tempFilePaths[0]) {
          setPosterImage(res.tempFilePaths[0])
        }
      },
    })
  }, [])

  // 获取地理位置
  const getLocation = useCallback(async () => {
    try {
      const res = await Taro.getLocation({
        type: 'gcj02',
      })
      // 逆地理编码获取地址（这里简化处理，实际项目中需要调用地图API）
      const location = `${res.latitude.toFixed(4)}, ${res.longitude.toFixed(4)}`
      return location
    } catch (error) {
      console.error('获取地理位置失败:', error)
      Taro.showToast({
        title: '获取位置失败',
        icon: 'none',
      })
      return ''
    }
  }, [])

  // 墙纸开关位置
  const handlePosterLocationToggle = useCallback(async (checked: boolean) => {
    setPosterUseLocation(checked)
    if (checked && !posterLocation) {
      const location = await getLocation()
      setPosterLocation(location)
    }
  }, [posterLocation, getLocation])

  // 心情开关位置
  const handleMoodLocationToggle = useCallback(async (checked: boolean) => {
    setMoodUseLocation(checked)
    if (checked && !moodLocation) {
      const location = await getLocation()
      setMoodLocation(location)
    }
  }, [moodLocation, getLocation])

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
        useLocation: posterUseLocation,
        location: posterUseLocation ? posterLocation : undefined,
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
        location: moodUseLocation ? moodLocation : undefined,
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
  }, [type, posterTitle, posterMood, posterTopic, posterImage, posterUseLocation, posterLocation, moodTitle, moodText, moodDurationIdx, moodScope, moodUseLocation, moodLocation, todoText, todoRoute, onSubmit])

  if (!open) return null

  const getTitle = () => {
    if (type === 'poster') return '发布墙纸'
    if (type === 'mood') return '发布心情'
    if (type === 'todo') return '新建待办'
  }

  return (
    <View className="publish-modal" catchMove>
      <View className="pm-mask" onClick={onClose} />
      <View className="pm-content" catchMove>
        {/* 头部 */}
        <View className="pm-header">
          <Text className="pm-title">{getTitle()}</Text>
          <View className="pm-close" onClick={onClose}>
            <Text>×</Text>
          </View>
        </View>

        {/* 内容区 */}
        <View className="pm-body">
          {/* 墙纸表单 */}
          {type === 'poster' && (
            <>
              <View className="pm-field">
                <Text className="pm-label">标题</Text>
                <Input
                  className="pm-input"
                  type="text"
                  placeholder="请输入标题"
                  value={posterTitle}
                  onInput={(e) => setPosterTitle(e.detail.value)}
                />
              </View>

              <View className="pm-field">
                <Text className="pm-label">心情</Text>
                <NativeTextarea
                  value={posterMood}
                  maxlength={200}
                  placeholder="分享你的心情..."
                  onInput={setPosterMood}
                />
                <Text className="pm-counter">{posterMood.length}/200</Text>
              </View>

              <View className="pm-field">
                <Text className="pm-label">话题（可选）</Text>
                <Input
                  className="pm-input"
                  type="text"
                  placeholder="添加话题标签"
                  value={posterTopic}
                  onInput={(e) => setPosterTopic(e.detail.value)}
                />
              </View>

              <View className="pm-field">
                <Text className="pm-label">封面图片</Text>
                <View className="pm-image-upload" onClick={chooseImage}>
                  {posterImage ? (
                    <Image className="pm-image-preview" src={posterImage} mode="aspectFill" />
                  ) : (
                    <View className="pm-image-placeholder">
                      <Text className="pm-icon">+</Text>
                      <Text className="pm-hint">添加图片</Text>
                    </View>
                  )}
                </View>
              </View>

              <View className="pm-field">
                <View className="pm-field-row">
                  <Text className="pm-label">添加地点</Text>
                  <Toggle checked={posterUseLocation} onChange={handlePosterLocationToggle} />
                </View>
                {posterUseLocation && posterLocation && (
                  <Text className="pm-location-text">{posterLocation}</Text>
                )}
              </View>
            </>
          )}

          {/* 心情动态表单 */}
          {type === 'mood' && (
            <>
              <View className="pm-field">
                <Text className="pm-label">标题（可选）</Text>
                <Input
                  className="pm-input"
                  type="text"
                  placeholder="输入标题"
                  value={moodTitle}
                  onInput={(e) => setMoodTitle(e.detail.value)}
                />
              </View>

              <View className="pm-field">
                <Text className="pm-label">心情内容</Text>
                <NativeTextarea
                  value={moodText}
                  maxlength={200}
                  placeholder="此刻的心情是..."
                  onInput={setMoodText}
                />
                <Text className="pm-counter">{moodText.length}/200</Text>
              </View>

              <View className="pm-field">
                <Text className="pm-label">持续时间</Text>
                <Picker
                  mode="selector"
                  range={DURATION_OPTIONS}
                  value={moodDurationIdx}
                  onChange={(e) => setMoodDurationIdx(Number(e.detail.value))}
                >
                  <View className="pm-picker">
                    <Text className="pm-picker-text">{DURATION_OPTIONS[moodDurationIdx]}</Text>
                    <Text className="pm-picker-arrow">▼</Text>
                  </View>
                </Picker>
              </View>

              <View className="pm-field">
                <Text className="pm-label">发布范围</Text>
                <View className="pm-chips">
                  {SCOPE_OPTIONS.map((opt) => (
                    <View
                      key={opt.key}
                      className={moodScope === opt.key ? 'pm-chip active' : 'pm-chip'}
                      onClick={() => setMoodScope(opt.key)}
                    >
                      <Text>{opt.label}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View className="pm-field">
                <View className="pm-field-row">
                  <Text className="pm-label">添加地点</Text>
                  <Toggle checked={moodUseLocation} onChange={handleMoodLocationToggle} />
                </View>
                {moodUseLocation && moodLocation && (
                  <Text className="pm-location-text">{moodLocation}</Text>
                )}
              </View>
            </>
          )}

          {/* 待办表单 */}
          {type === 'todo' && (
            <>
              <View className="pm-field">
                <Text className="pm-label">待办内容</Text>
                <Input
                  className="pm-input"
                  type="text"
                  placeholder="请输入待办内容"
                  value={todoText}
                  onInput={(e) => setTodoText(e.detail.value)}
                />
              </View>

              <View className="pm-field">
                <Text className="pm-label">路线（可选）</Text>
                <Input
                  className="pm-input"
                  type="text"
                  placeholder="添加路线信息"
                  value={todoRoute}
                  onInput={(e) => setTodoRoute(e.detail.value)}
                />
              </View>
            </>
          )}
        </View>

        {/* 底部按钮 */}
        <View className="pm-footer">
          <Button className="pm-btn pm-btn-cancel" onClick={onClose}>
            取消
          </Button>
          <Button 
            className="pm-btn pm-btn-submit" 
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? '发布中...' : '发布'}
          </Button>
        </View>
      </View>
    </View>
  )
}

