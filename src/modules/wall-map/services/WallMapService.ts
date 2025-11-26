import Taro from '@tarojs/taro'

// 类型定义：地图气泡
export type MapBubble =
  | {
      id: string
      type: 'user'
      x: number
      y: number
      nickname: string
      mood: string
      distanceText: string
    }
  | {
      id: string
      type: 'topic'
      x: number
      y: number
      topicName: string
      activeCount: number
      posterCount: number
    }
  | {
      id: string
      type: 'cluster'
      x: number
      y: number
      count: number
      bbox: { minX: number; minY: number; maxX: number; maxY: number }
    }

// 模拟延时
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// 根据视口与缩放生成模糊坐标与随机微偏移的气泡数据
import { get, API_BASE_URL } from '@/services/api'

export async function fetchMapBubbles(params: {
  width: number
  height: number
  zoom: number
  center?: { lat: number; lng: number }
}): Promise<MapBubble[]> {
  const { width, height, zoom, center } = params
  // 优先尝试真实接口，失败则回退到mock
  try {
    const query: Record<string, any> = {
      zoom,
      width,
      height,
    }
    if (center) {
      query.lat = center.lat
      query.lng = center.lng
    }
    const resp = await get<{ items: MapBubble[] }>('/v1/map/bubbles', query)
    if (resp && Array.isArray(resp.items) && resp.items.length) {
      return resp.items
    }
  } catch (e) {
    // 忽略错误，回退到mock
  }
  await delay(200)

  // 地图逻辑尺寸（简单倍数映射）
  const mapW = width * 3
  const mapH = height * 3

  const rand = (min: number, max: number) => Math.random() * (max - min) + min
  const jitter = () => rand(-12, 12) // 随机微偏移，避免精确坐标

  const items: MapBubble[] = []
  const total = 24

  for (let i = 0; i < total; i++) {
    const baseX = rand(0, mapW)
    const baseY = rand(0, mapH)
    const x = baseX + jitter()
    const y = baseY + jitter()
    const isUser = i % 2 === 0

    if (isUser) {
      items.push({
        id: `u-${zoom}-${i}`,
        type: 'user',
        x,
        y,
        nickname: `用户${i}`,
        mood: '今天天气不错',
        distanceText: `${Math.floor(rand(200, 1200))}m`,
      })
    } else {
      items.push({
        id: `t-${zoom}-${i}`,
        type: 'topic',
        x,
        y,
        topicName: `话题${i}`,
        activeCount: Math.floor(rand(10, 200)),
        posterCount: Math.floor(rand(5, 50)),
      })
    }
  }

  return items
}

export type MapDetail = {
  id: string
  title: string
  subtitle: string
  posterCount: number
  participantCount: number
  cover?: string
  avatar?: string
  nickname?: string
  timeText?: string
  locationText?: string
  description?: string
}

export async function fetchMapDetail(id: string): Promise<MapDetail> {
  await delay(200)
  const isUser = id.startsWith('u-')
  if (isUser) {
    return {
      id,
      title: '用户心墙',
      subtitle: '附近 · 轻互动',
      posterCount: Math.floor(Math.random() * 50) + 5,
      participantCount: Math.floor(Math.random() * 200) + 20,
      avatar: '',
      nickname: '附近用户',
      timeText: '今天 14:30',
      locationText: '距您约 500m',
      description: '分享了今天的心情与附近的活动，欢迎互动',
    }
  }
  return {
    id,
    title: '话题心墙',
    subtitle: '活跃度提升中',
    posterCount: Math.floor(Math.random() * 300) + 50,
    participantCount: Math.floor(Math.random() * 800) + 100,
    avatar: '',
    nickname: '话题主持',
    timeText: '本周热门',
    locationText: '城市热点区域',
    description: '大家正在围绕该话题交流与发布墙纸',
  }
}
