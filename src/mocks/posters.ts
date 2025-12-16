import type { PosterItem, PosterEditForm } from '@/modules/profile/types'

type PosterCreatePayload = { title: string; mood: string; topic?: string; cover?: string; date: string }

const posterStore: Record<string, PosterItem> = {}

function ensureSeed(date: string) {
  // 每天只补一次默认数据，避免覆盖用户创建的数据
  const keyA = `poster-${date}-0`
  if (posterStore[keyA]) return
  posterStore[keyA] = {
    id: keyA,
    cover: '',
    title: '阅读打卡',
    mood: '平静',
    topic: '兴趣话题',
    stats: { likes: 10, comments: 5 },
    date,
  }
  const keyB = `poster-${date}-1`
  posterStore[keyB] = {
    id: keyB,
    cover: '',
    title: '夜跑记录',
    mood: '活力',
    topic: '兴趣话题',
    stats: { likes: 11, comments: 6 },
    date,
  }
}

function formatDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${dd}`
}

export function mockFetchPostersRange(endDate: string, days: number): PosterItem[] {
  const end = new Date(endDate)
  const arr: PosterItem[] = []

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end)
    d.setDate(d.getDate() - i)
    const ds = formatDate(d)

    ensureSeed(ds)
  }

  Object.values(posterStore).forEach((p) => {
    if (p.date >= formatDate(new Date(new Date(endDate).getTime() - (days - 1) * 24 * 3600 * 1000)) && p.date <= endDate) {
      arr.push(p)
    }
  })

  return arr.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1))
}

export function mockCreatePoster(payload: PosterCreatePayload): PosterItem {
  ensureSeed(payload.date)
  const id = `local-poster-${Date.now()}`
  const created: PosterItem = {
    id,
    cover: payload.cover,
    title: payload.title,
    mood: payload.mood,
    topic: payload.topic,
    stats: { likes: 0, comments: 0 },
    date: payload.date,
  }
  posterStore[id] = created
  return created
}

export function mockDeletePoster(id: string): void {
  delete posterStore[id]
}

export function mockUpdatePoster(id: string, data: PosterEditForm): PosterItem {
  const prev = posterStore[id]
  const next: PosterItem = {
    id,
    cover: data.cover,
    title: data.title,
    mood: data.mood,
    topic: data.topic,
    date: prev?.date || new Date().toISOString().split('T')[0],
    stats: prev?.stats,
  }
  posterStore[id] = next
  return next
}
