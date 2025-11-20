import { useCallback, useEffect, useMemo, useState } from 'react'
import Taro from '@tarojs/taro'
import { fetchMapBubbles, type MapBubble } from '../services/WallMapService'

// 视图模型：负责缩放、平移与数据加载
export default function useWallMapViewModel() {
  // 视口尺寸（页面宽高）
  const [viewport, setViewport] = useState({ width: 375, height: 667 })
  // 缩放值
  const [zoom, setZoom] = useState(1)
  // 可平移内容尺寸（用于定位）
  const [contentSize, setContentSize] = useState({ width: 1200, height: 1200 })
  // 气泡数据
  const [bubbles, setBubbles] = useState<MapBubble[]>([])
  // 加载状态
  const [loading, setLoading] = useState(false)

  // 初始化视口尺寸
  useEffect(() => {
    try {
      const info = Taro.getSystemInfoSync()
      const w = info.windowWidth
      const h = info.windowHeight
      setViewport({ width: w, height: h })
      setContentSize({ width: w * 3, height: h * 3 })
    } catch {
      // 忽略错误
    }
  }, [])

  const reload = useCallback(async () => {
    setLoading(true)
    try {
      const data = await fetchMapBubbles({ width: viewport.width, height: viewport.height, zoom })
      setBubbles(data)
    } finally {
      setLoading(false)
    }
  }, [viewport.width, viewport.height, zoom])

  useEffect(() => {
    reload()
  }, [reload])

  const handleScale = useCallback((next: number) => {
    const clamped = Math.max(0.6, Math.min(2.0, next))
    setZoom(clamped)
  }, [])

  return {
    viewport,
    contentSize,
    zoom,
    bubbles,
    loading,
    handleScale,
    reload,
  }
}