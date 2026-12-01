import { seeded } from '@/modules/heartwall/posts'
import fold from '@/assets/wall/fold.svg'
import ripple from '@/assets/wall/ripple.svg'
const entries = seeded.slice(0, 3)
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
  const { width, height } = params
  await delay(140)
  const positions = [[0.12, 0.15], [0.50, 0.34], [0.15, 0.55]]
  const spots: MapBubble[] = entries.map((entry, index) => ({
    id: entry.id, type: 'user',
    x: Math.round(width * positions[index][0]), y: Math.round(height * positions[index][1]),
    nickname: entry.author, mood: entry.title, distanceText: entry.kind,
  }))
  return [...spots, {
    id: 'weekend-route', type: 'topic', x: Math.round(width * 0.94), y: Math.round(height * 0.5),
    topicName: '今日心情', activeCount: 3, posterCount: entries.length,
  }]
}

export async function mockFetchMapDetail(bubble: MapBubble): Promise<MapDetail> {
  await delay(120)
  if (bubble.type === 'user') {
    const entry = entries.find((item) => item.id === bubble.id) || entries[0]
    return {
      id: bubble.id, bubbleType: 'user', nickname: entry.author, moodText: entry.title,
      content: entry.body, gallery: entry.art ? [entry.art === 'fold' ? fold : ripple] : [], timeText: entry.time,
      locationText: entry.kind, distanceText: '心墙', cofit: 3,
    }
  }
  return {
    id: bubble.id, bubbleType: 'topic', topicName: bubble.topicName,
    description: '附近的人分享了墙纸、待办和心情。', posters: entries.length, cofit: 0,
    comments: entries.map((entry) => ({ id: entry.id, nickname: entry.author, text: entry.replies[0] || entry.title, timeText: entry.time })),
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
