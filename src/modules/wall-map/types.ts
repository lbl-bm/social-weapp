import type { MapBubble } from './services/WallMapService'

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
  return (item as ClusterItem).type === 'cluster'
}

