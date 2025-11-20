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

// 模拟延时
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// 根据视口与缩放生成模糊坐标与随机微偏移的气泡数据
export async function fetchMapBubbles(params: {
  width: number
  height: number
  zoom: number
}): Promise<MapBubble[]> {
  const { width, height, zoom } = params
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