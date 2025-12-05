import { fetchWallFeed } from '@/modules/discover/services/WallFeedService'
import { del, put } from '@/services/api'
import type { PosterItem, PosterEditForm } from '../types'

function formatDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${dd}`
}

export async function fetchPostersRange(endDate: string, days: number): Promise<PosterItem[]> {
  const end = new Date(endDate)
  const arr: PosterItem[] = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end)
    d.setDate(d.getDate() - i)
    const ds = formatDate(d)
    const feed = await fetchWallFeed(undefined, { scope: 'poster', date: ds })
    const items = (feed.items || []).filter((it) => it.type === 'poster')
    items.forEach((it, idx) => {
      arr.push({
        id: `${it.id}`,
        cover: (it as any).image || '',
        title: (it as any).title || '',
        mood: ((it as any).title || '').replace(/墙纸 $/, ''),
        topic: idx % 2 === 0 ? '兴趣话题' : '日常记录',
        stats: { likes: 5 + idx, comments: 2 + (idx % 4) },
        date: ds,
      })
    })
  }
  return arr
}

/**
 * 删除 Poster
 */
export async function deletePoster(id: string): Promise<void> {
  try {
    await del(`/v1/poster/${id}`)
  } catch (error) {
    console.error('[PosterService] deletePoster failed:', error)
    throw new Error('删除失败，请稍后再试')
  }
}

/**
 * 更新 Poster
 */
export async function updatePoster(id: string, data: PosterEditForm): Promise<PosterItem> {
  try {
    const resp = await put<PosterItem>(`/v1/poster/${id}`, data)
    if (resp && resp.id) return resp
  } catch (error) {
    console.error('[PosterService] updatePoster failed:', error)
  }
  // 返回模拟数据
  return {
    id,
    cover: data.cover,
    title: data.title,
    mood: data.mood,
    topic: data.topic,
    date: new Date().toISOString().split('T')[0],
  }
}

