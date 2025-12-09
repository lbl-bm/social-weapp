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
  // 每个日期生成 2-3 条数据
  const arr: PosterItem[] = []
  
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end)
    d.setDate(d.getDate() - i)
    const ds = formatDate(d)
    
    // 每天固定生成 2-3 条数据
    const count = 2 + (i % 2) 
    
    for (let j = 0; j < count; j++) {
      const typeSeed = (i + j) % 2
      const isPoster = typeSeed === 0
      
      // 添加 todolist 和 poster
      if (isPoster) {
        arr.push({
          id: `poster-${ds}-${j}`,
          type: 'poster',
          cover: '',
          title: j % 2 === 0 ? '阅读打卡' : '夜跑记录',
          mood: j % 2 === 0 ? '平静' : '活力',
          topic: '兴趣话题',
          stats: { likes: 10 + j, comments: 5 + j },
          date: ds,
        })
      } else {
        arr.push({
            id: `todo-${ds}-${j}`,
            type: 'todolist',
            title: '今日待办',
            mood: '专注',
            date: ds,
            items: [
                { id: `i-${ds}-${j}-1`, text: '完成代码重构', cofit: 3 },
                { id: `i-${ds}-${j}-2`, text: '阅读30分钟', cofit: 5 }
            ],
            // 为了兼容 PosterItem 类型，填充一些默认值
            cover: '',
            topic: '',
            stats: { likes: 0, comments: 0 }
        } as any)
      }
    }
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

