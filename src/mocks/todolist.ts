import type { TodoEditForm, TodoItem } from '@/modules/profile/types'

const cofitCounts: Record<string, number> = {}

const todoStore: Record<string, TodoItem[]> = {}

function seedTodos(date: string): TodoItem[] {
  return [
    { id: `m-${date}-1`, text: '今天记录一下心情', date, cofit: 3 },
    { id: `m-${date}-2`, text: '跑步 5km', route: '公园-东门-河边', date, cofit: 1 },
  ]
}

export function mockFetchTodolist(date: string): TodoItem[] {
  if (!todoStore[date]) {
    todoStore[date] = seedTodos(date)
  }
  return todoStore[date]
}

export function mockCreateTodolist(payload: { text: string; route?: string; date: string }): TodoItem {
  if (!todoStore[payload.date]) {
    todoStore[payload.date] = seedTodos(payload.date)
  }
  const created: TodoItem = {
    id: `local-${Date.now()}`,
    text: payload.text,
    route: payload.route,
    date: payload.date,
    cofit: 0,
  }
  todoStore[payload.date] = [created, ...todoStore[payload.date]]
  return created
}

export function mockCreateCofit(payload: { id: string }): { id: string; count: number } {
  const next = (cofitCounts[payload.id] || 0) + 1
  cofitCounts[payload.id] = next
  return { id: payload.id, count: next }
}

export function mockDeleteTodolist(id: string): void {
  Object.keys(todoStore).forEach((d) => {
    todoStore[d] = todoStore[d].filter((it) => it.id !== id)
  })
}

export function mockUpdateTodolist(id: string, data: TodoEditForm): TodoItem {
  let hit: TodoItem | undefined
  Object.keys(todoStore).forEach((d) => {
    todoStore[d] = todoStore[d].map((it) => {
      if (it.id !== id) return it
      hit = { ...it, text: data.text, route: data.route }
      return hit!
    })
  })
  return (
    hit || {
      id,
      text: data.text,
      route: data.route,
      date: new Date().toISOString().split('T')[0],
      cofit: 0,
    }
  )
}
