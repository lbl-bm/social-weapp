import { get, post } from '@/services/api'
import type { MapBubble, UploadedLocation, MapDetail, BackdropBlock } from '../types'
import { USE_MOCK } from '@/config'
import { mockFetchBackdropBlocks, mockFetchMapBubbles, mockFetchMapDetail } from '@/mocks'

export async function uploadUserLocation(payload: UploadedLocation): Promise<boolean> {
  if (USE_MOCK) return true
  try {
    await post('/v1/map/location', payload)
    return true
  } catch {
    return false
  }
}

export async function reportViewport(payload: { width: number; height: number; zoom: number; center?: UploadedLocation }) {
  if (USE_MOCK) return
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
  if (USE_MOCK) {
    return mockFetchMapBubbles({ width, height, zoom, center })
  }
  try {
    const resp = await get<{ items: MapBubble[] }>('/v1/map/bubbles', {
      width,
      height,
      zoom,
      lat: center?.lat,
      lng: center?.lng,
    })
    if (resp && Array.isArray(resp.items) && resp.items.length) return resp.items
    return []
  } catch (e) {
    // ignore and fall back
    if (USE_MOCK) {
      return mockFetchMapBubbles({ width, height, zoom, center })
    }
    throw e
  }
}

export async function fetchMapDetail(bubble: MapBubble): Promise<MapDetail> {
  if (USE_MOCK) {
    return mockFetchMapDetail(bubble)
  }
  try {
    const resp = await get<MapDetail>('/v1/map/detail', { id: bubble.id })
    if (resp && resp.id) return resp
    throw new Error('地图详情缺少条目标识')
  } catch (e) {
    // mock fallback
    if (USE_MOCK) {
      return mockFetchMapDetail(bubble)
    }
    throw e
  }
}

export async function fetchBackdropBlocks(params: { width: number; height: number }): Promise<BackdropBlock[]> {
  const { width, height } = params
  if (USE_MOCK) {
    return mockFetchBackdropBlocks({ width, height })
  }
  try {
    const resp = await get<{ items: BackdropBlock[] }>('/v1/map/backdrop', { width, height })
    if (resp && Array.isArray(resp.items) && resp.items.length) return resp.items
    return []
  } catch (e) {
    // mock fallback
    if (USE_MOCK) {
      return mockFetchBackdropBlocks({ width, height })
    }
    throw e
  }
}

export async function trackBubbleTap(payload: { id: string; type: 'user' | 'topic' | 'cluster' }): Promise<void> {
  if (USE_MOCK) return
  try {
    await post('/v1/map/tap', payload)
  } catch {
    // ignore
  }
}
