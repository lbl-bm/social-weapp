import { fetchWallFeed } from '@/modules/discover/services/WallFeedService'

export type PosterItem = {
  id: string
  cover?: string
  title?: string
  mood?: string
  topic?: string
  stats?: { likes: number; comments: number }
  date: string
}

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

