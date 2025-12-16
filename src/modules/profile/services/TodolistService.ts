import { get, post, del, put } from '@/services/api'
import type { TodoItem, TodoEditForm } from '../types'
import { USE_MOCK } from '@/config'
import { mockCreateCofit, mockCreateTodolist, mockDeleteTodolist, mockFetchTodolist, mockUpdateTodolist } from '@/mocks'

export async function fetchTodolist(date: string): Promise<TodoItem[]> {
  if (USE_MOCK) {
    return mockFetchTodolist(date)
  }

  const resp = await get<{ items: TodoItem[] }>('/v1/todolist', { date })
  return resp?.items || []
}

export async function createTodolist(payload: { text: string; route?: string; date: string }): Promise<TodoItem> {
  if (USE_MOCK) {
    return mockCreateTodolist(payload)
  }

  return post<TodoItem>('/v1/todolist', payload)
}

export async function createCofit(payload: { id: string }): Promise<{ id: string; count: number }> {
  if (USE_MOCK) {
    return mockCreateCofit(payload)
  }

  return post<{ id: string; count: number }>('/v1/interactions/cofit', payload)
}

/**
 * 删除 TodoList
 */
export async function deleteTodolist(id: string): Promise<void> {
  if (USE_MOCK) {
    return mockDeleteTodolist(id)
  }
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
  if (USE_MOCK) {
    return mockUpdateTodolist(id, data)
  }

  return put<TodoItem>(`/v1/todolist/${id}`, data)
}
