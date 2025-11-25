import React, { useMemo, useRef, useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, Input, Textarea, Picker } from '@tarojs/components'
import './index.scss'

type DrawerState = 'half' | 'full'

type Location = { latitude: number; longitude: number } | null

type PosterPayload = {
  type: 'poster'
  date?: string
  title?: string
  text?: string
  image?: string
  location?: Location
}

type MoodPayload = {
  type: 'mood'
  date?: string
  text?: string
  durationHours?: number
  location?: Location
}

type Props = {
  open: boolean
  state: DrawerState
  reduceMotion?: boolean
  defaultDate?: string
  onStateChange: (s: DrawerState) => void
  onClose: () => void
  onSubmitPoster?: (payload: PosterPayload) => void
  onSubmitMood?: (payload: MoodPayload) => void
}

export default function PublishEntryDrawer({
  open,
  state,
  reduceMotion = false,
  defaultDate,
  onStateChange,
  onClose,
  onSubmitPoster,
  onSubmitMood,
}: Props) {
  // 触控位移起/终点，用于判断向上或向下拖拽以改变抽屉状态
  const startYRef = useRef<number | null>(null)

  // 抽屉状态切换的简单逻辑：从半屏到全屏或反之
  const nextStateUp = (s: DrawerState): DrawerState => (s === 'half' ? 'full' : 'full')
  const nextStateDown = (s: DrawerState): DrawerState => (s === 'full' ? 'half' : 'half')

  // 遮罩透明度：全屏时更深，半屏时略浅
  const maskOpacity = useMemo(() => {
    if (!open) return 0
    return state === 'full' ? 0.4 : 0.3
  }, [open, state])

  // 步骤管理：入口选择 / 贴墙纸表单 / 心情动态表单
  const [step, setStep] = useState<'entry' | 'poster' | 'mood'>('entry')

  // 贴墙纸表单状态
  const [posterTitle, setPosterTitle] = useState('')
  const [posterText, setPosterText] = useState('')
  const [posterImage, setPosterImage] = useState<string>('')
  const [posterLocation, setPosterLocation] = useState<Location>(null)

  // 心情动态表单状态
  const [moodText, setMoodText] = useState('')
  const [moodLocation, setMoodLocation] = useState<Location>(null)
  const durationRange = useMemo(() => ['24小时', '3天', '7天', '14天'], [])
  const durationHoursMap = useMemo(() => [24, 72, 168, 336], [])
  const [durationIdx, setDurationIdx] = useState(0)

  // 触摸开始：记录起点
  const onTouchStart = (e: any) => {
    startYRef.current = e.touches?.[0]?.clientY ?? null
  }

  // 触摸结束：根据位移方向与阈值改变抽屉状态
  const onTouchEnd = (e: any) => {
    const startY = startYRef.current
    const endY = e.changedTouches?.[0]?.clientY ?? null
    startYRef.current = null
    if (startY == null || endY == null) return
    const delta = endY - startY
    const threshold = 64
    if (delta <= -threshold) {
      onStateChange(nextStateUp(state))
      return
    }
    if (delta >= threshold) {
      onStateChange(nextStateDown(state))
      return
    }
  }

  // 关联发布位置：请求定位授权，获取经纬度
  const handleAssociateLocation = async (mode: 'poster' | 'mood') => {
    try {
      const setting = await Taro.getSetting()
      if (!setting.authSetting['scope.userLocation']) {
        await Taro.authorize({ scope: 'scope.userLocation' })
      }
      const loc = await Taro.getLocation({ type: 'gcj02' })
      const val: Location = { latitude: loc.latitude, longitude: loc.longitude }
      if (mode === 'poster') setPosterLocation(val)
      if (mode === 'mood') setMoodLocation(val)
    } catch (err) {
      // 用户拒绝或设备不支持，打印但不打断流程
      console.warn('定位授权或获取失败', err)
      try {
        await Taro.showToast({ title: '未获取定位', icon: 'none' })
      } catch {}
    }
  }

  // 选择图片：用于贴墙纸
  const handleChooseImage = async () => {
    try {
      const res = await Taro.chooseImage({ count: 1, sizeType: ['compressed'], sourceType: ['album', 'camera'] })
      const path = (res.tempFilePaths && res.tempFilePaths[0]) || ''
      if (path) setPosterImage(path)
    } catch (err) {
      console.warn('选择图片失败', err)
      try {
        await Taro.showToast({ title: '选择图片失败', icon: 'none' })
      } catch {}
    }
  }

  // 发布贴墙纸：组装数据并回调
  const submitPoster = () => {
    const payload: PosterPayload = {
      type: 'poster',
      date: defaultDate,
      title: posterTitle.trim() || undefined,
      text: posterText.trim() || undefined,
      image: posterImage || undefined,
      location: posterLocation || undefined,
    }
    onSubmitPoster?.(payload)
    onClose()
  }

  // 发布心情动态：组装数据并回调
  const submitMood = () => {
    const payload: MoodPayload = {
      type: 'mood',
      date: defaultDate,
      text: moodText.trim() || undefined,
      durationHours: durationHoursMap[durationIdx],
      location: moodLocation || undefined,
    }
    onSubmitMood?.(payload)
    onClose()
  }

  return (
    <>
      {open && (
        <View className="ped-mask" style={{ opacity: maskOpacity }} onClick={onClose} onTouchStart={onClose} />
      )}
      <View
        className={`ped-card ${open ? 'open' : ''} state-${state} ${reduceMotion ? 'reduce' : ''}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <View className="ped-handle" />
        <View className="ped-content">
          {step === 'entry' && (
            <>
              <Text className="ped-title">选择发布类型</Text>
              <View className="ped-actions">
                <View className="ped-btn" onClick={() => setStep('poster')}><Text>贴墙纸</Text></View>
                <View className="ped-btn" onClick={() => setStep('mood')}><Text>心情动态</Text></View>
              </View>
            </>
          )}

          {step === 'poster' && (
            <>
              <Text className="ped-title">贴墙纸</Text>
              <View className="ped-section">
                <Text className="ped-label">标题</Text>
                <Input className="ped-input" value={posterTitle} placeholder="输入标题" onInput={(e) => setPosterTitle(e.detail.value)} />
              </View>
              <View className="ped-section">
                <Text className="ped-label">文字内容</Text>
                <Textarea className="ped-textarea" value={posterText} placeholder="输入文字内容" onInput={(e) => setPosterText((e.detail as any).value)} />
              </View>
              <View className="ped-section">
                <Text className="ped-label">图片</Text>
                <View className="ped-image-row">
                  {posterImage ? (
                    <Image className="ped-image" src={posterImage} mode="aspectFill" />
                  ) : (
                    <View className="ped-image placeholder" />
                  )}
                  <View className="ped-mini-btn" onClick={handleChooseImage}><Text>选择图片</Text></View>
                </View>
              </View>
              <View className="ped-section">
                <Text className="ped-label">关联位置（可选）</Text>
                <View className="ped-row">
                  <View className="ped-mini-btn" onClick={() => handleAssociateLocation('poster')}><Text>获取定位</Text></View>
                  <Text className="ped-loc-text">{posterLocation ? `${posterLocation.latitude.toFixed(5)}, ${posterLocation.longitude.toFixed(5)}` : '未选择'}</Text>
                </View>
              </View>
              <View className="ped-actions">
                <View className="ped-btn secondary" onClick={() => setStep('entry')}><Text>返回</Text></View>
                <View className="ped-btn primary" onClick={submitPoster}><Text>发布</Text></View>
              </View>
            </>
          )}

          {step === 'mood' && (
            <>
              <Text className="ped-title">心情动态</Text>
              <View className="ped-section">
                <Text className="ped-label">文字内容</Text>
                <Textarea className="ped-textarea" value={moodText} placeholder="输入文字内容" onInput={(e) => setMoodText((e.detail as any).value)} />
              </View>
              <View className="ped-section">
                <Text className="ped-label">关联位置（可选）</Text>
                <View className="ped-row">
                  <View className="ped-mini-btn" onClick={() => handleAssociateLocation('mood')}><Text>获取定位</Text></View>
                  <Text className="ped-loc-text">{moodLocation ? `${moodLocation.latitude.toFixed(5)}, ${moodLocation.longitude.toFixed(5)}` : '未选择'}</Text>
                </View>
              </View>
              <View className="ped-section">
                <Text className="ped-label">有效时长</Text>
                <Picker mode="selector" range={durationRange} value={durationIdx} onChange={(e) => setDurationIdx(Number((e.detail as any).value))}>
                  <View className="ped-picker"><Text>{durationRange[durationIdx]}</Text></View>
                </Picker>
              </View>
              <View className="ped-actions">
                <View className="ped-btn secondary" onClick={() => setStep('entry')}><Text>返回</Text></View>
                <View className="ped-btn primary" onClick={submitMood}><Text>发布</Text></View>
              </View>
            </>
          )}
        </View>
      </View>
    </>
  )
}

