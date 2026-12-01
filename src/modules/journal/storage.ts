import Taro from '@tarojs/taro'

export type Reply = { id: string; text: string }
const savedKey = 'heartwall.journal.saved.v1'
const replyKey = (id: string) => 'heartwall.journal.replies.v1.' + id

export function readSaved(): string[] {
  const value = Taro.getStorageSync(savedKey)
  return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : []
}

export function toggleSaved(id: string): string[] {
  const old = readSaved()
  const next = old.includes(id) ? old.filter((key) => key !== id) : [...old, id]
  Taro.setStorageSync(savedKey, next)
  return next
}

export function readReplies(id: string): Reply[] {
  const value = Taro.getStorageSync(replyKey(id))
  return Array.isArray(value) ? value.filter((item) => typeof item?.id === 'string' && typeof item?.text === 'string') : []
}

export function addReply(id: string, text: string): Reply[] {
  const next = [...readReplies(id), { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), text }]
  Taro.setStorageSync(replyKey(id), next)
  return next
}
