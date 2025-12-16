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

export type UserMapDetail = {
  id: string
  bubbleType: 'user'
  nickname: string
  avatar?: string
  moodText: string
  content: string
  gallery: string[]
  timeText: string
  locationText: string
  distanceText: string
  cofit?: number
}

export type TopicMapDetail = {
  id: string
  bubbleType: 'topic'
  topicName: string
  description: string
  posters: number
  cofit?: number
  comments: { id: string; nickname: string; text: string; timeText: string }[]
}

export type MapDetail = UserMapDetail | TopicMapDetail

export type BackdropBlock = { id: string; left: number; top: number; width: number; height: number }

export type ClusterItem = {
  id: string
  type: 'cluster'
  x: number
  y: number
  count: number
  bbox: { minX: number; minY: number; maxX: number; maxY: number }
}

export type BubbleRenderItem = MapBubble | ClusterItem

export function isClusterItem(item: BubbleRenderItem): item is ClusterItem {
  return item.type === 'cluster'
}
