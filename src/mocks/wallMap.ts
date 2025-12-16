import type { BackdropBlock, MapBubble, MapDetail, UploadedLocation } from '@/modules/wall-map/types'

type DelayOptions = { min?: number; max?: number }

function delay(ms: number | DelayOptions = 200) {
  if (typeof ms === 'number') return new Promise((resolve) => setTimeout(resolve, ms))
  const min = ms.min ?? 120
  const max = ms.max ?? 260
  const random = Math.floor(Math.random() * (max - min) + min)
  return new Promise((resolve) => setTimeout(resolve, random))
}

export async function mockFetchMapBubbles(params: {
  width: number
  height: number
  zoom: number
  center?: UploadedLocation
}): Promise<MapBubble[]> {
  const { width, height, zoom } = params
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

export async function mockFetchMapDetail(bubble: MapBubble): Promise<MapDetail> {
  await delay()
  if (bubble.type === 'user') {
    return {
      id: bubble.id,
      bubbleType: 'user',
      nickname: bubble.nickname,
      avatar: '',
      moodText: bubble.mood,
      content: '分享了今天的心情与附近的活动，欢迎互动，点击关注即可共同维护这面心墙。',
      gallery: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
      ],
      timeText: '今天 14:30',
      locationText: '距您约 500m',
      distanceText: bubble.distanceText,
      cofit: 3,
    }
  }
  return {
    id: bubble.id,
    bubbleType: 'topic',
    topicName: bubble.topicName,
    description: '大家正在围绕该话题交流与发布墙纸，参与即可获得额外的活跃值奖励。',
    posters: bubble.posterCount,
    cofit: 0,
    comments: Array.from({ length: 4 }).map((_, idx) => ({
      id: `${bubble.id}-c-${idx}`,
      nickname: `心友${idx + 1}`,
      text: ['好喜欢这个话题！', '已经打卡，欢迎一起互动', '分享了一些照片，快来围观'][idx % 3],
      timeText: `${idx + 1}小时前`,
    })),
  }
}

export async function mockFetchBackdropBlocks(params: { width: number; height: number }): Promise<BackdropBlock[]> {
  const { width, height } = params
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
