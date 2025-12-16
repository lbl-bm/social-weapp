import type { MoodEditForm, MoodItem } from '@/modules/profile/types'

type MoodCreatePayload = {
  title?: string
  text: string
  durationHours?: number
  useLocation?: boolean
  scope?: 'activity' | 'topic' | 'profile'
  date: string
}

const moodStore: Record<string, MoodItem> = {}

function formatDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${dd}`
}

function ensureSeed(date: string) {
  const key = `mood-${date}-0`
  if (moodStore[key]) return
  moodStore[key] = {
    id: key,
    title: '今日心情',
    text: '记录一下今天的状态～',
    durationHours: 2,
    useLocation: false,
    scope: 'profile',
    date,
  }
}

export function mockFetchMoodsRange(endDate: string, days: number): MoodItem[] {
  const end = new Date(endDate)
  const start = new Date(end)
  start.setDate(start.getDate() - (days - 1))
  const startStr = formatDate(start)

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end)
    d.setDate(d.getDate() - i)
    ensureSeed(formatDate(d))
  }

  return Object.values(moodStore)
    .filter((x) => x.date >= startStr && x.date <= endDate)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : -1))
}

export function mockCreateMood(payload: MoodCreatePayload): MoodItem {
  ensureSeed(payload.date)
  const id = `local-mood-${Date.now()}`
  const created: MoodItem = {
    id,
    title: payload.title,
    text: payload.text,
    durationHours: payload.durationHours,
    useLocation: payload.useLocation,
    scope: payload.scope,
    date: payload.date,
  }
  moodStore[id] = created
  return created
}

export function mockUpdateMood(id: string, payload: MoodEditForm): MoodItem {
  const prev = moodStore[id]
  const next: MoodItem = {
    id,
    title: payload.title,
    text: payload.text,
    durationHours: payload.durationHours,
    useLocation: payload.useLocation,
    scope: payload.scope,
    date: prev?.date || new Date().toISOString().split('T')[0],
  }
  moodStore[id] = next
  return next
}

export function mockDeleteMood(id: string): void {
  delete moodStore[id]
}
