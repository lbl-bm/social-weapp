import type { WaterfallItem } from '@/components/WaterfallList/index'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function mockItems(page: number, seed: number): WaterfallItem[] {
  const arr: WaterfallItem[] = []
  const posterTitles = ['电影夜海报', '旅行心情海报', '阅读打卡海报', '跑步记录海报']
  const intros = ['兴趣：音乐/电影/运动', '城市：上海，热爱摄影', '喜欢独立摇滚与科幻片', '周末露营爱好者']
  const todoPools = [
    ['去看电影', '写读书笔记', '跑步5公里'],
    ['买票准备展览', '剪片10分钟', '联系同伴'],
    ['背单词20个', '整理照片', '做晚饭'],
    ['任务A', '任务B', '任务C'],
  ]

  for (let i = 0; i < 12; i++) {
    const id = `wf-${seed}-${page}-${i}`
    const typeRand = (i + page + seed) % 3
    if (typeRand === 0) {
      const title = posterTitles[(i + seed) % posterTitles.length]
      arr.push({ id, type: 'poster', image: '', title })
    } else if (typeRand === 1) {
      const nickname = `匿名用户#${page}${i}`
      const intro = intros[(i + page) % intros.length]
      arr.push({ id, type: 'profile_summary', avatar: '', nickname, intro })
    } else {
      const items = todoPools[(i + seed) % todoPools.length]
      arr.push({ id, type: 'todolist', title: '今日事项', items })
    }
  }
  return arr
}

function dateSeed(date?: string) {
  if (!date) return 0
  try {
    const d = new Date(date)
    return Math.floor(d.getTime() / (24 * 3600 * 1000)) % 10000
  } catch {
    return 0
  }
}

export async function fetchWallFeed(
  cursor?: string,
  opts?: { q?: string; scope?: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'all'; date?: string }
): Promise<{ items: WaterfallItem[]; next_cursor?: string }> {
  const page = cursor ? parseInt(cursor, 10) : 1
  await delay(300)
  const seed = dateSeed(opts?.date)
  let items = mockItems(page, seed)

  // 作用域筛选
  const scope = opts?.scope || 'all'
  if (scope !== 'all') {
    items = items.filter((it) => it.type === scope)
  }

  // 关键词筛选
  const q = (opts?.q || '').trim()
  if (q) {
    const lower = q.toLowerCase()
    items = items.filter((it) => {
      if (it.type === 'poster') return (it.title || '').toLowerCase().includes(lower)
      if (it.type === 'profile_summary')
        return (
          (it.nickname || '').toLowerCase().includes(lower) || (it.intro || '').toLowerCase().includes(lower)
        )
      if (it.type === 'todolist')
        return (
          (it.title || '').toLowerCase().includes(lower) || (it.items || []).some((s) => s.toLowerCase().includes(lower))
        )
      return false
    })
  }
  const next = page < 3 ? String(page + 1) : undefined
  return { items, next_cursor: next }
}