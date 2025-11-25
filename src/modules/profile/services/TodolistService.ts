import { get, post } from '@/services/api'

export type TodoItem = {
  id: string
  text: string
  route?: string
  date: string
  cofit?: number
}

export async function fetchTodolist(date: string): Promise<TodoItem[]> {
  try {
    const resp = await get<{ items: TodoItem[] }>('/v1/todolist', { date })
    if (resp && Array.isArray(resp.items)) return resp.items
  } catch {}
  return [
    { id: `m-${date}-1`, text: '今天记录一下心情', date, cofit: 3 },
    { id: `m-${date}-2`, text: '跑步 5km', route: '公园-东门-河边', date, cofit: 1 },
  ]
}

export async function createTodolist(payload: { text: string; route?: string; date: string }): Promise<TodoItem> {
  try {
    const resp = await post<TodoItem>('/v1/todolist', payload)
    if (resp && resp.id) return resp
  } catch {}
  return { id: `local-${Date.now()}`, text: payload.text, route: payload.route, date: payload.date, cofit: 0 }
}

export async function createCofit(payload: { id: string }): Promise<{ id: string; count: number }> {
  try {
    const resp = await post<{ id: string; count: number }>('/v1/interactions/cofit', payload)
    if (resp && resp.id) return resp
  } catch {}
  return { id: payload.id, count: 1 }
}
