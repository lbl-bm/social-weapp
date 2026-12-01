import Taro from '@tarojs/taro'
import { Post, seeded } from './posts'

export type Reply = { id: string; text: string }
const key = (name: string) => 'heartwall.wall.v1.' + name

function list<T>(name: string): T[] {
  const value = Taro.getStorageSync(key(name))
  return Array.isArray(value) ? value : []
}
function write<T>(name: string, items: T[]): T[] {
  Taro.setStorageSync(key(name), items)
  return items
}
export function readFlags(name: 'saved' | 'likes'): string[] {
  return list<string>(name)
}
export function toggleFlag(name: 'saved' | 'likes', id: string): string[] {
  const current = readFlags(name)
  return write(
    name,
    current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]
  )
}
export function readReplies(id: string): Reply[] {
  return list<Reply>('replies.' + id)
}
export function addReply(id: string, text: string): Reply[] {
  return write('replies.' + id, [
    ...readReplies(id),
    { id: Date.now().toString(36), text },
  ])
}
export function allPosts(): Post[] {
  return [...list<Post>('posts'), ...seeded]
}
export function createMood(text: string): Post {
  const now = new Date()
  const post: Post = {
    id: 'local-' + now.getTime().toString(36),
    kind: '心情',
    author: '我',
    time: now.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    title: text,
    body: '',
    likes: 0,
    replies: [],
  }
  write('posts', [post, ...list<Post>('posts')])
  return post
}
