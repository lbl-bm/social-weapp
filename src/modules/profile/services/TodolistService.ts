import { get, post, del, put } from '@/services/api'
import type { TodoItem, TodoEditForm } from '../types'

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

/**
 * 删除 TodoList
 */
export async function deleteTodolist(id: string): Promise<void> {
  try {
    await del(`/v1/todolist/${id}`)
  } catch (error) {
    console.error('[TodolistService] deleteTodolist failed:', error)
    throw new Error('删除失败，请稍后再试')
  }
}

/**
 * 更新 TodoList
 */
export async function updateTodolist(id: string, data: TodoEditForm): Promise<TodoItem> {
  try {
    const resp = await put<TodoItem>(`/v1/todolist/${id}`, data)
    if (resp && resp.id) return resp
  } catch (error) {
    console.error('[TodolistService] updateTodolist failed:', error)
  }
  // 返回模拟数据
  return {
    id,
    text: data.text,
    route: data.route,
    date: new Date().toISOString().split('T')[0],
    cofit: 0,
  }
}
