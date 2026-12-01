import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Taro from '@tarojs/taro'
import { fetchMapBubbles, fetchMapDetail, uploadUserLocation, reportViewport } from '../services/WallMapService'
import type { MapBubble, MapDetail, ClusterItem, BubbleRenderItem } from '../types'
import { USE_MOCK } from '@/config/featureFlags'
import { useAppSelector } from '@/store/hooks'
import { createCofit } from '@/modules/profile/services/TodolistService'

// 视图模型：负责缩放、平移与数据加载
export default function useWallMapViewModel() {
  const isLoggedIn = useAppSelector((s) => s.user.isLoggedIn)

  // 视口尺寸（页面宽高）
  const [viewport, setViewport] = useState({ width: 375, height: 667 })
  // 缩放值
  const [zoom, setZoom] = useState(1)
  // 可平移内容尺寸（用于定位）
  const [contentSize, setContentSize] = useState({ width: 1200, height: 1200 })
  // 原始气泡数据（用户与话题）
  const [bubbles, setBubbles] = useState<MapBubble[]>([])
  // 加载状态
  const [loading, setLoading] = useState(false)
  // 动效降级标记（低端机关闭复杂动效）
  const [reduceMotion, setReduceMotion] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerState, setDrawerState] = useState<'half' | 'full'>('half')
  const [drawerData, setDrawerData] = useState<MapDetail | undefined>(undefined)

  const [locationGranted, setLocationGranted] = useState<boolean | null>(null)
  const [locationError, setLocationError] = useState<'denied' | 'unavailable' | 'failed' | null>(null)

  // 初始化视口尺寸与地理中心
  useEffect(() => {
    try {
      const info = Taro.getSystemInfoSync()
      const w = info.windowWidth
      const h = info.windowHeight
      setViewport({ width: w, height: h })
      setContentSize({ width: w * 3, height: h * 3 })
      // 根据设备性能信息降级动效（微信环境可能提供 benchmarkLevel）
      const level = (info as any).benchmarkLevel as number | undefined
      if (typeof level === 'number') {
        setReduceMotion(level <= 15)
      } else {
        // 无法获取性能等级时，保守不降级
        setReduceMotion(false)
      }
    } catch {
      // 忽略错误
    }
  }, [])

  const [center, setCenter] = useState<{ lat: number; lng: number } | undefined>(undefined)

  const resolveLocation = useCallback(async () => {
    if (USE_MOCK) {
      setCenter({ lat: 29.55, lng: 106.57 })
      setLocationGranted(true)
      setLocationError(null)
      return
    }
    try {
      const res = await Taro.getLocation({ type: 'gcj02' })
      setCenter({ lat: res.latitude, lng: res.longitude })
      setLocationGranted(true)
      setLocationError(null)
      try { await uploadUserLocation({ lat: res.latitude, lng: res.longitude }) } catch {}
    } catch (err: any) {
      setCenter(undefined)
      setLocationGranted(false)
      const msg = String(err?.errMsg || err?.message || '')
      if (msg.includes('auth deny') || msg.includes('authorize') || msg.includes('auth denied')) {
        setLocationError('denied')
      } else if (msg.includes('location') || msg.includes('GPS') || msg.includes('定位')) {
        setLocationError('unavailable')
      } else {
        setLocationError('failed')
      }
    }
  }, [])

  const checkLocationPermission = useCallback(async () => {
    if (USE_MOCK) return resolveLocation()
    try {
      const setting = await Taro.getSetting()
      const granted = !!setting.authSetting?.['scope.userLocation']
      setLocationGranted(granted)
      if (granted) {
        resolveLocation()
      } else {
        setCenter(undefined)
        setLocationError('denied')
      }
    } catch {
      setLocationGranted(false)
      setLocationError('failed')
      setCenter(undefined)
    }
  }, [resolveLocation])

  useEffect(() => {
    checkLocationPermission()
  }, [checkLocationPermission])

  const requestLocationPermission = useCallback(async () => {
    try {
      await Taro.authorize({ scope: 'scope.userLocation' })
      await resolveLocation()
    } catch {
      setLocationGranted(false)
      setLocationError('denied')
      Taro.showToast({ title: '需要定位权限以使用心墙地图', icon: 'none' })
    }
  }, [resolveLocation])

  const retryLocation = useCallback(async () => {
    await resolveLocation()
  }, [resolveLocation])

  const openSystemLocationSettings = useCallback(() => {
    Taro.openSetting()
  }, [])

  const handleCofit = useCallback(async (id: string) => {
    if (!id) return
    if (!isLoggedIn && !USE_MOCK) {
      Taro.reLaunch({ url: '/pages/login/index' })
      return
    }

    setDrawerData((prev) => {
      if (!prev || prev.id !== id) return prev
      return { ...prev, cofit: ((prev as any).cofit || 0) + 1 } as any
    })

    try {
      const resp = await createCofit({ id })
      setDrawerData((prev) => {
        if (!prev || prev.id !== resp.id) return prev
        return { ...prev, cofit: resp.count } as any
      })
      Taro.showToast({ title: '已合拍', icon: 'success' })
    } catch {
      setDrawerData((prev) => {
        if (!prev || prev.id !== id) return prev
        return { ...prev, cofit: Math.max(0, ((prev as any).cofit || 0) - 1) } as any
      })
    }
  }, [isLoggedIn])

  const reload = useCallback(async () => {
    // 如果没有定位权限，不加载气泡数据
    if (locationGranted === false) {
      setBubbles([])
      return
    }

    setLoading(true)
    try {
      // 上报视口信息（用于后端分析）
      try { 
        await reportViewport({ 
          width: viewport.width, 
          height: viewport.height, 
          zoom, 
          center 
        }) 
      } catch (error) {
        // 上报失败不影响主流程
        console.warn('Failed to report viewport:', error)
      }

      // 获取气泡数据
      const data = await fetchMapBubbles({ 
        width: viewport.width, 
        height: viewport.height, 
        zoom, 
        center 
      })
      
      setBubbles(data)
    } catch (error) {
      console.error('Failed to load map bubbles:', error)
      Taro.showToast({ 
        title: '加载气泡失败', 
        icon: 'none' 
      })
    } finally {
      setLoading(false)
    }
  }, [viewport.width, viewport.height, zoom, center, locationGranted])

  useEffect(() => {
    reload()
  }, [reload])

  const handleScale = useCallback((next: number) => {
    const clamped = Math.max(0.6, Math.min(2.0, next))
    setZoom(clamped)
  }, [])

  // 基于缩放的聚合参数
  const CLUSTER_BREAKPOINT = 1.15 // 小于该缩放进入聚合模式
  const CLUSTER_MIN_COUNT = 3 // 单格最少元素形成聚合

  // 聚合算法：基于网格分箱，对同一网格内的元素进行合并
  const renderItems = useMemo<BubbleRenderItem[]>(() => {
    const result: BubbleRenderItem[] = []
    if (!bubbles || bubbles.length === 0) return result

    // 当缩放较小时启用聚合
    const enableCluster = zoom < CLUSTER_BREAKPOINT

    if (!enableCluster) {
      // 缩放足够大时直接渲染原始元素（包含后端返回的cluster将被忽略）
      return bubbles.filter((b) => (b as any).type !== 'cluster') as MapBubble[]
    }

    // 网格大小随缩放变化：缩小时增大格子以提升聚合程度
    const baseCell = 140 // 基准格尺寸（像素）
    const cellSize = baseCell / Math.max(zoom, 0.6)

    // 分箱并统计
    const bins = new Map<string, { items: MapBubble[]; minX: number; minY: number; maxX: number; maxY: number }>()

    for (const b of bubbles) {
      const cx = Math.floor(b.x / cellSize)
      const cy = Math.floor(b.y / cellSize)
      const key = `${cx},${cy}`
      const bin = bins.get(key)
      if (!bin) {
        bins.set(key, {
          items: [b],
          minX: b.x,
          minY: b.y,
          maxX: b.x,
          maxY: b.y,
        })
      } else {
        bin.items.push(b)
        bin.minX = Math.min(bin.minX, b.x)
        bin.minY = Math.min(bin.minY, b.y)
        bin.maxX = Math.max(bin.maxX, b.x)
        bin.maxY = Math.max(bin.maxY, b.y)
      }
    }

    // 生成渲染项：达到阈值的格子输出聚合芯片，否则输出原始元素
    let clusterSeq = 0
    bins.forEach((bin) => {
      if (bin.items.length >= CLUSTER_MIN_COUNT) {
        const avgX = bin.items.reduce((s, it) => s + it.x, 0) / bin.items.length
        const avgY = bin.items.reduce((s, it) => s + it.y, 0) / bin.items.length
        const cluster: ClusterItem = {
          id: `c-${Math.round(zoom * 100)}-${clusterSeq++}`,
          type: 'cluster',
          x: avgX,
          y: avgY,
          count: bin.items.length,
          bbox: { minX: bin.minX, minY: bin.minY, maxX: bin.maxX, maxY: bin.maxY },
        }
        result.push(cluster)
      } else {
        // 保留原始元素（过滤后端 cluster）
        result.push(...bin.items.filter((x) => (x as any).type !== 'cluster'))
      }
    })

    return result
  }, [bubbles, zoom])

  // 点击聚合芯片时提升缩放（仅缩放，不打开详情）
  const handleClusterTap = useCallback(() => {
    const next = Math.min(2.0, zoom * 1.25)
    setZoom(next)
  }, [zoom])

  const selectedId = useRef<string>()
  const openDrawer = useCallback(async (item: MapBubble) => {
    selectedId.current = item.id
    setDrawerOpen(true)
    setDrawerState('half')
    setDrawerData(item.type === 'user' ? {
      id: item.id, bubbleType: 'user', nickname: item.nickname,
      moodText: item.mood, distanceText: item.distanceText, content: '', gallery: [], timeText: '', locationText: '',
    } : {
      id: item.id, bubbleType: 'topic', topicName: item.topicName,
      description: '', posters: item.posterCount, comments: [],
    })

    try {
      // 异步加载详细信息
      const detail = await fetchMapDetail(item)
      if (selectedId.current === item.id) setDrawerData(detail)
    } catch (error) {
      if (selectedId.current !== item.id) return
      console.error('Failed to load map detail:', error)
      Taro.showToast({ 
        title: '加载详情失败', 
        icon: 'none' 
      })
      // 保留基础信息，不关闭抽屉
    }
  }, [])

  const closeDrawer = useCallback(() => {
    selectedId.current = undefined
    setDrawerOpen(false)
    setDrawerData(undefined)
  }, [])

  return {
    viewport,
    contentSize,
    zoom,
    renderItems,
    loading,
    handleScale,
    handleClusterTap,
    reduceMotion,
    drawerOpen,
    drawerState,
    drawerData,
    setDrawerState,
    openDrawer,
    closeDrawer,
    reload,
    locationGranted,
    locationError,
    requestLocationPermission,
    openSystemLocationSettings,
    retryLocation,
    handleCofit,
  }
}
