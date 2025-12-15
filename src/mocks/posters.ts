import type { PosterItem, PosterEditForm } from '@/modules/profile/types'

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

    const count = 2 + (i % 2)

    for (let j = 0; j < count; j++) {
      const typeSeed = (i + j) % 2
      const isPoster = typeSeed === 0

      if (isPoster) {
        arr.push(
          {
            id: `poster-${ds}-${j}`,
            type: 'poster',
            cover: '',
            title: j % 2 === 0 ? '阅读打卡' : '夜跑记录',
            mood: j % 2 === 0 ? '平静' : '活力',
            topic: '兴趣话题',
            stats: { likes: 10 + j, comments: 5 + j },
            date: ds,
          } as any
        )
      } else {
        arr.push({
          id: `todo-${ds}-${j}`,
          type: 'todolist',
          title: '今日待办',
          mood: '专注',
          date: ds,
          items: [
            { id: `i-${ds}-${j}-1`, text: '完成代码重构', cofit: 3 },
            { id: `i-${ds}-${j}-2`, text: '阅读30分钟', cofit: 5 },
          ],
          cover: '',
          topic: '',
          stats: { likes: 0, comments: 0 },
        } as any)
      }
    }
  }

  return arr
}

export function mockUpdatePoster(id: string, data: PosterEditForm): PosterItem {
  return {
    id,
    cover: data.cover,
    title: data.title,
    mood: data.mood,
    topic: data.topic,
    date: new Date().toISOString().split('T')[0],
  }
}
