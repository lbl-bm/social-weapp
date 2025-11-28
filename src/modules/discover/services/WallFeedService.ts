import type { WaterfallItem } from '@/components/WaterfallList/index'
import { fetchCampaignSummaries } from '@/services/campaign'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function mockItems(page: number, seed: number): WaterfallItem[] {
  const arr: WaterfallItem[] = []
  const posterTitles = ['电影夜', '旅行心情', '阅读打卡', '跑步记录']
  const intros = ['兴趣：音乐/电影/运动', '城市：上海，热爱摄影', '喜欢独立摇滚与科幻片', '周末露营爱好者']
  const moodPools = [
    ['今天的风很温柔', '一杯热茶刚刚好', '傍晚的云像棉花糖'],
    ['在街角遇到一只小猫', '想去海边吹风', '把喜欢写进备忘录'],
    ['雨后的空气很清透', '想见见老朋友', '夜色安静得刚刚好'],
    ['简单的快乐也很动人', '努力但不焦虑', '对自己温柔一点'],
  ]

  for (let i = 0; i < 12; i++) {
    const id = `wf-${seed}-${page}-${i}`
    const typeRand = (i + page + seed) % 3
    if (typeRand === 0) {
      const title = posterTitles[(i + seed) % posterTitles.length]
      const nickname = `匿名用户#${page}${i}`
      arr.push({ id, type: 'poster', image: '', title, authorName: nickname, authorAvatar: '' })
    } else if (typeRand === 1) {
      const nickname = `匿名用户#${page}${i}`
      const intro = intros[(i + page) % intros.length]
      arr.push({ id, type: 'profile_summary', avatar: '', nickname, intro })
    } else {
      const texts = moodPools[(i + seed) % moodPools.length]
      const items = texts.map((t, idx) => ({ id: `${id}-todo-${idx}`, text: t, cofit: (idx + page + seed) % 3 }))
      const nickname = `匿名用户#${page}${i}`
      arr.push({ id, type: 'todolist', title: '此刻', items, authorName: nickname, authorAvatar: '' })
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
  opts?: { q?: string; scope?: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all'; date?: string }
): Promise<{ items: WaterfallItem[]; next_cursor?: string }> {
  const page = cursor ? parseInt(cursor, 10) : 1
  await delay(300)
  const seed = dateSeed(opts?.date)
  let items = mockItems(page, seed)
  const campaigns = await fetchCampaignSummaries(seed + page)
  items = [...campaigns.map((c, idx) => ({ ...c, id: `${c.id}-${page}-${idx}` })), ...items]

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
          (it.title || '').toLowerCase().includes(lower) || (it.items || []).some((s) => (s.text || '').toLowerCase().includes(lower))
        )
      return false
    })
  }
  const next = page < 3 ? String(page + 1) : undefined
  return { items, next_cursor: next }
}
