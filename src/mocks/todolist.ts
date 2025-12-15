import type { TodoEditForm, TodoItem } from '@/modules/profile/types'

export function mockFetchTodolist(date: string): TodoItem[] {
  return [
    { id: `m-${date}-1`, text: '今天记录一下心情', date, cofit: 3 },
    { id: `m-${date}-2`, text: '跑步 5km', route: '公园-东门-河边', date, cofit: 1 },
  ]
}

export function mockCreateTodolist(payload: { text: string; route?: string; date: string }): TodoItem {
  return { id: `local-${Date.now()}`, text: payload.text, route: payload.route, date: payload.date, cofit: 0 }
}

export function mockCreateCofit(payload: { id: string }): { id: string; count: number } {
  return { id: payload.id, count: 1 }
}

export function mockUpdateTodolist(id: string, data: TodoEditForm): TodoItem {
  return {
    id,
    text: data.text,
    route: data.route,
    date: new Date().toISOString().split('T')[0],
    cofit: 0,
  }
}
