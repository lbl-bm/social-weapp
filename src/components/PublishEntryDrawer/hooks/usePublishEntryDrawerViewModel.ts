/**
 * PublishEntryDrawer 的 ViewModel 层
 * 负责管理组件的状态和交互逻辑
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { 
  PublishEntryDrawerProps, 
  PublishEntryDrawerViewModel,
  PublishStep,
  PublishScope,
  Location,
  PosterPayload,
  MoodPayload
} from '../types'
import { calculateMaskOpacity, getDurationOptions, getDurationHoursMap, getNextStateUp, getNextStateDown } from '../services/DrawerService'
import { requestLocation } from '../services/LocationService'
import { chooseImage as chooseImageService } from '../services/ImageService'

export default function usePublishEntryDrawerViewModel(
  props: PublishEntryDrawerProps
): PublishEntryDrawerViewModel {
  const { open, state, reduceMotion = false, defaultDate, onStateChange, onClose, onSubmitPoster, onSubmitMood } = props

  // 抽屉动画状态
  const [renderCard, setRenderCard] = useState(false)
  const [animOpen, setAnimOpen] = useState(false)

  // 当前发布步骤
  const [step, setStep] = useState<PublishStep>('entry')

  // 贴墙纸表单状态
  const [posterTitle, setPosterTitle] = useState('')
  const [posterText, setPosterText] = useState('')
  const [posterImage, setPosterImage] = useState('')
  const [posterLocation, setPosterLocation] = useState<Location | null>(null)
  const [posterUseLocation, setPosterUseLocation] = useState(false)
  const [posterScope, setPosterScope] = useState<PublishScope>('activity')

  // 心情动态表单状态
  const [moodTitle, setMoodTitle] = useState('')
  const [moodText, setMoodText] = useState('')
  const [moodLocation, setMoodLocation] = useState<Location | null>(null)
  const [moodUseLocation, setMoodUseLocation] = useState(false)
  const [durationIdx, setDurationIdx] = useState(0)
  const [moodScope, setMoodScope] = useState<PublishScope>('activity')

  // 触摸位移起点
  const startYRef = useRef<number | null>(null)

  // 持续时间选项
  const durationRange = useMemo(() => getDurationOptions(), [])
  const durationHoursMap = useMemo(() => getDurationHoursMap(), [])

  // 计算遮罩透明度
  const maskOpacity = useMemo(() => calculateMaskOpacity(animOpen, state), [animOpen, state])

  // 处理抽屉打开/关闭动画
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

  // 当抽屉关闭时，重置状态
  useEffect(() => {
    if (!open) {
      setStep('entry')
      setPosterTitle('')
      setPosterText('')
      setPosterImage('')
      setPosterLocation(null)
      setPosterUseLocation(false)
      setPosterScope('activity')
      setMoodTitle('')
      setMoodText('')
      setMoodLocation(null)
      setMoodUseLocation(false)
      setDurationIdx(0)
      setMoodScope('activity')
    }
  }, [open])

  // 导航函数
  const goToPoster = useCallback(() => setStep('poster'), [])
  const goToMood = useCallback(() => setStep('mood'), [])
  const goToEntry = useCallback(() => setStep('entry'), [])

  // 贴墙纸相关操作
  const updatePosterTitle = useCallback((v: string) => setPosterTitle(v), [])
  const updatePosterText = useCallback((v: string) => setPosterText(v), [])
  const updatePosterScope = useCallback((s: PublishScope) => setPosterScope(s), [])

  const chooseImage = useCallback(async () => {
    const path = await chooseImageService()
    if (path) setPosterImage(path)
  }, [])

  const togglePosterLocation = useCallback(async (on: boolean) => {
    setPosterUseLocation(on)
    if (on) {
      const loc = await requestLocation()
      setPosterLocation(loc)
    } else {
      setPosterLocation(null)
    }
  }, [])

  // 心情动态相关操作
  const updateMoodTitle = useCallback((v: string) => setMoodTitle(v), [])
  const updateMoodText = useCallback((v: string) => setMoodText(v), [])
  const updateMoodScope = useCallback((s: PublishScope) => setMoodScope(s), [])
  const changeDuration = useCallback((idx: number) => setDurationIdx(idx), [])

  const toggleMoodLocation = useCallback(async (on: boolean) => {
    setMoodUseLocation(on)
    if (on) {
      const loc = await requestLocation()
      setMoodLocation(loc)
    } else {
      setMoodLocation(null)
    }
  }, [])

  // 提交贴墙纸
  const submitPoster = useCallback(() => {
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
  }, [defaultDate, posterTitle, posterText, posterImage, posterUseLocation, posterLocation, posterScope, onSubmitPoster, onClose])

  // 提交心情动态
  const submitMood = useCallback(() => {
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
  }, [defaultDate, moodTitle, moodText, durationHoursMap, durationIdx, moodUseLocation, moodLocation, moodScope, onSubmitMood, onClose])

  // 触摸事件处理
  const handleTouchStart = useCallback((e: any) => {
    startYRef.current = e.touches?.[0]?.clientY ?? null
  }, [])

  const handleTouchEnd = useCallback((e: any) => {
    const startY = startYRef.current
    const endY = e.changedTouches?.[0]?.clientY ?? null
    startYRef.current = null
    if (startY == null || endY == null) return
    const delta = endY - startY
    const threshold = 64
    if (delta <= -threshold) {
      onStateChange(getNextStateUp(state))
      return
    }
    if (delta >= threshold) {
      onStateChange(getNextStateDown(state))
      return
    }
  }, [state, onStateChange])

  // 组装表单数据
  const posterForm = useMemo(() => ({
    title: posterTitle,
    text: posterText,
    image: posterImage,
    useLocation: posterUseLocation,
    location: posterLocation,
    scope: posterScope,
  }), [posterTitle, posterText, posterImage, posterUseLocation, posterLocation, posterScope])

  const moodForm = useMemo(() => ({
    title: moodTitle,
    text: moodText,
    useLocation: moodUseLocation,
    location: moodLocation,
    durationIdx,
    scope: moodScope,
  }), [moodTitle, moodText, moodUseLocation, moodLocation, durationIdx, moodScope])

  return {
    renderCard,
    animOpen,
    maskOpacity,
    step,
    posterForm,
    moodForm,
    durationRange,
    goToPoster,
    goToMood,
    goToEntry,
    updatePosterTitle,
    updatePosterText,
    updatePosterScope,
    chooseImage,
    togglePosterLocation,
    updateMoodTitle,
    updateMoodText,
    updateMoodScope,
    toggleMoodLocation,
    changeDuration,
    submitPoster,
    submitMood,
    handleTouchStart,
    handleTouchEnd,
  }
}
