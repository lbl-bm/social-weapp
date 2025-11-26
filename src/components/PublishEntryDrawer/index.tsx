import React, { useEffect, useMemo, useRef, useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, Input, Textarea, Picker, Switch } from '@tarojs/components'
import PosterEdit from './PosterEdit'
import MoodEdit from './MoodEdit'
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
  scope?: 'activity' | 'topic' | 'profile'
}

type MoodPayload = {
  type: 'mood'
  date?: string
  text?: string
  durationHours?: number
  location?: Location
  scope?: 'activity' | 'topic' | 'profile'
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

  const [renderCard, setRenderCard] = useState(false)
  const [animOpen, setAnimOpen] = useState(false)
  const maskOpacity = useMemo(() => {
    if (!animOpen) return 0
    return state === 'full' ? 0.4 : 0.3
  }, [animOpen, state])

  useEffect(() => {
    if (open) {
      setRenderCard(true)
      const id = requestAnimationFrame(() => setAnimOpen(true))
      return () => cancelAnimationFrame(id)
    } else {
      setAnimOpen(false)
      const timeout = setTimeout(() => setRenderCard(false), reduceMotion ? 200 : 400)
      return () => clearTimeout(timeout)
    }
  }, [open, reduceMotion])

  const [step, setStep] = useState<'entry' | 'poster' | 'mood'>('entry')

  // 贴墙纸表单状态
  const [posterTitle, setPosterTitle] = useState('')
  const [posterText, setPosterText] = useState('')
  const [posterImage, setPosterImage] = useState<string>('')
  const [posterLocation, setPosterLocation] = useState<Location>(null)
  const [posterUseLocation, setPosterUseLocation] = useState(false)
  const [posterScope, setPosterScope] = useState<'activity' | 'topic' | 'profile'>('activity')

  // 心情动态表单状态
  const [moodText, setMoodText] = useState('')
  const [moodTitle, setMoodTitle] = useState('')
  const [moodLocation, setMoodLocation] = useState<Location>(null)
  const durationRange = useMemo(() => ['24小时', '3天', '7天', '14天'], [])
  const durationHoursMap = useMemo(() => [24, 72, 168, 336], [])
  const [durationIdx, setDurationIdx] = useState(0)
  const [moodUseLocation, setMoodUseLocation] = useState(false)
  const [moodScope, setMoodScope] = useState<'activity' | 'topic' | 'profile'>('activity')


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
      location: posterUseLocation ? posterLocation || undefined : undefined,
      scope: posterScope,
    }
    onSubmitPoster?.(payload)
    onClose()
  }

  // 发布心情动态：组装数据并回调
  const submitMood = () => {
    const payload: MoodPayload = {
      type: 'mood',
      date: defaultDate,
      text: [moodTitle.trim(), moodText.trim()].filter((x) => x).join('\n') || undefined,
      durationHours: durationHoursMap[durationIdx],
      location: moodUseLocation ? moodLocation || undefined : undefined,
      scope: moodScope,
    }
    onSubmitMood?.(payload)
    onClose()
  }


  return (
    <>
      {renderCard && (
        <View className="ped-mask" style={{ opacity: maskOpacity }} onClick={onClose} onTouchStart={onClose} />
      )}
      <View
        className={`ped-card ${animOpen ? 'open' : ''} state-${state} ${reduceMotion ? 'reduce' : ''}`}
      >
        <View className="ped-handle" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} />
        <View className="ped-content">
          {step === 'entry' && (
            <>
              <Text className="ped-title">选择发布类型</Text>
              <View className="ped-actions">
                <View className="ped-btn" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={() => setStep('poster')}><Text>贴墙纸</Text></View>
                <View className="ped-btn" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={() => setStep('mood')}><Text>心情动态</Text></View>
                
              </View>
            </>
          )}

          {step === 'poster' && (
            <PosterEdit
              title={posterTitle}
              text={posterText}
              image={posterImage}
              useLocation={posterUseLocation}
              location={posterLocation || undefined}
              scope={posterScope}
              onTitleChange={setPosterTitle}
              onTextChange={(v) => setPosterText(v)}
              onChooseImage={handleChooseImage}
              onToggleLocation={(on) => {
                setPosterUseLocation(on)
                if (on) handleAssociateLocation('poster')
                else setPosterLocation(null)
              }}
              onSelectScope={(s) => setPosterScope(s)}
              onBack={() => setStep('entry')}
              onSubmit={submitPoster}
            />
          )}

          {step === 'mood' && (
            <MoodEdit
              title={moodTitle}
              text={moodText}
              useLocation={moodUseLocation}
              location={moodLocation || undefined}
              durationRange={durationRange}
              durationIdx={durationIdx}
              scope={moodScope}
              onTitleChange={setMoodTitle}
              onTextChange={(v) => setMoodText(v)}
              onToggleLocation={(on) => {
                setMoodUseLocation(on)
                if (on) handleAssociateLocation('mood')
                else setMoodLocation(null)
              }}
              onChangeDuration={(idx) => setDurationIdx(idx)}
              onSelectScope={(s) => setMoodScope(s)}
              onBack={() => setStep('entry')}
              onSubmit={submitMood}
            />
          )}

          
        </View>
      </View>
    </>
  )
}
