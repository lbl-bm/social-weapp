import { get, post } from './api'

type DelayOptions = { min?: number; max?: number }

function delay(ms: number | DelayOptions = 200) {
  if (typeof ms === 'number') return new Promise((resolve) => setTimeout(resolve, ms))
  const min = ms.min ?? 120
  const max = ms.max ?? 260
  const random = Math.floor(Math.random() * (max - min) + min)
  return new Promise((resolve) => setTimeout(resolve, random))
}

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

export type UploadedLocation = {
  lat: number
  lng: number
}

export async function uploadUserLocation(payload: UploadedLocation): Promise<boolean> {
  try {
    await post('/v1/map/location', payload)
    return true
  } catch {
    return false
  }
}

export async function reportViewport(payload: { width: number; height: number; zoom: number; center?: UploadedLocation }) {
  try {
    await post('/v1/map/viewport', payload)
  } catch {
    // 忽略上报失败
  }
}

export async function fetchMapBubbles(params: {
  width: number
  height: number
  zoom: number
  center?: UploadedLocation
}): Promise<MapBubble[]> {
  const { width, height, zoom, center } = params
  try {
    const resp = await get<{ items: MapBubble[] }>('/v1/map/bubbles', {
      width,
      height,
      zoom,
      lat: center?.lat,
      lng: center?.lng,
    })
    if (resp && Array.isArray(resp.items) && resp.items.length) return resp.items
  } catch {
    // ignore and fall back
  }

  await delay({ min: 180, max: 320 })

  const mapW = width * 3
  const mapH = height * 3
  const rand = (min: number, max: number) => Math.random() * (max - min) + min
  const jitter = () => rand(-12, 12)
  const items: MapBubble[] = []
  for (let i = 0; i < 28; i++) {
    const x = rand(0, mapW) + jitter()
    const y = rand(0, mapH) + jitter()
    if (i % 2 === 0) {
      items.push({
        id: `u-${zoom}-${i}`,
        type: 'user',
        x,
        y,
        nickname: `用户${i}`,
        mood: ['今天心情不错', '想分享个故事', '散步遇见了好风景'][i % 3],
        distanceText: `${Math.floor(rand(200, 1500))}m`,
      })
    } else {
      items.push({
        id: `t-${zoom}-${i}`,
        type: 'topic',
        x,
        y,
        topicName: `话题${i}`,
        activeCount: Math.floor(rand(10, 260)),
        posterCount: Math.floor(rand(5, 80)),
      })
    }
  }
  return items
}

export type UserMapDetail = {
  id: string
  bubbleType: 'user'
  nickname: string
  moodText: string
  content: string
  gallery: string[]
  timeText: string
  locationText: string
  distanceText: string
}

export type TopicMapDetail = {
  id: string
  bubbleType: 'topic'
  topicName: string
  description: string
  posters: number
  comments: { id: string; nickname: string; text: string; timeText: string }[]
}

export type MapDetail = UserMapDetail | TopicMapDetail

export async function fetchMapDetail(bubble: MapBubble): Promise<MapDetail> {
  try {
    const resp = await get<MapDetail>('/v1/map/detail', { id: bubble.id })
    if (resp && resp.id) return resp
  } catch {
    // mock fallback
  }
  await delay()
  if (bubble.type === 'user') {
    return {
      id: bubble.id,
      bubbleType: 'user',
      nickname: bubble.nickname,
      moodText: bubble.mood,
      content: '分享了今天的心情与附近的活动，欢迎互动，点击关注即可共同维护这面心墙。',
      gallery: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
      ],
      timeText: '今天 14:30',
      locationText: '距您约 500m',
      distanceText: bubble.distanceText,
    }
  }
  return {
    id: bubble.id,
    bubbleType: 'topic',
    topicName: bubble.topicName,
    description: '大家正在围绕该话题交流与发布墙纸，参与即可获得额外的活跃值奖励。',
    posters: bubble.posterCount,
    comments: Array.from({ length: 4 }).map((_, idx) => ({
      id: `${bubble.id}-c-${idx}`,
      nickname: `心友${idx + 1}`,
      text: ['好喜欢这个话题！', '已经打卡，欢迎一起互动', '分享了一些照片，快来围观'][idx % 3],
      timeText: `${idx + 1}小时前`,
    })),
  }
}

export type BackdropBlock = { id: string; left: number; top: number; width: number; height: number }

export async function fetchBackdropBlocks(params: { width: number; height: number }): Promise<BackdropBlock[]> {
  const { width, height } = params
  try {
    const resp = await get<{ items: BackdropBlock[] }>('/v1/map/backdrop', { width, height })
    if (resp && Array.isArray(resp.items) && resp.items.length) return resp.items
  } catch {
    // mock fallback
  }

  await delay({ min: 80, max: 160 })
  const blocks: BackdropBlock[] = []
  for (let i = 0; i < 12; i++) {
    blocks.push({
      id: `block-${i}`,
      left: Math.random() * width,
      top: Math.random() * height,
      width: 80 + Math.random() * 120,
      height: 50 + Math.random() * 120,
    })
  }
  return blocks
}

export async function trackBubbleTap(payload: { id: string; type: 'user' | 'topic' | 'cluster' }): Promise<void> {
  try {
    await post('/v1/map/tap', payload)
  } catch {
    // ignore
  }
}

