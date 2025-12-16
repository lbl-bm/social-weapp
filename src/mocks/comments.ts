import type { CommentItem } from '@/modules/discover/services/CommentService'
import type { NotificationItem } from '@/modules/notifications/types'

type Actor = { id?: string; nickname?: string; avatar?: string }

type CommentListReq = { targetId: string; cursor?: string; size?: number }

type PostCommentReq = {
  targetId: string
  content: string
  replyToCommentId?: string
  actor?: Actor
}

type LikeCommentReq = {
  targetId: string
  commentId: string
  actor?: Actor
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const now = () => Date.now()

function randInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function makeId(prefix: string) {
  return `${prefix}-${now()}-${Math.random().toString(16).slice(2)}`
}

function resolveActor(actor?: Actor) {
  return {
    id: actor?.id || 'mock-me',
    nickname: actor?.nickname || '我',
    avatar: actor?.avatar || '',
  }
}

// ------------------------
// Notifications mock store
// ------------------------
const notificationStore: NotificationItem[] = []

export function mockAppendNotification(item: NotificationItem) {
  notificationStore.unshift(item)
  if (notificationStore.length > 50) notificationStore.length = 50
}

export function mockGetNotificationStore(): NotificationItem[] {
  return notificationStore
}

// ------------------------
// Comments mock store
// ------------------------
const commentStoreByTarget: Record<string, CommentItem[]> = {}

function seedTarget(targetId: string) {
  if (commentStoreByTarget[targetId]) return

  const seedCount = randInt(3, 8)
  const items: CommentItem[] = []
  for (let i = 0; i < seedCount; i++) {
    items.unshift({
      id: makeId('c'),
      targetId,
      content: ['太治愈了', '好喜欢这种感觉', '有点共鸣', '哈哈哈', '想知道你怎么做的'][i % 5],
      createdAt: now() - (seedCount - i) * 60_000,
      user: {
        id: `mock-u-${i + 1}`,
        nickname: `路人${i + 1}`,
        avatar: '',
      },
      likeCount: randInt(0, 9),
      likedByMe: false,
    })
  }
  commentStoreByTarget[targetId] = items
}

export async function mockFetchComments(params: CommentListReq): Promise<{ items: CommentItem[]; next_cursor?: string }> {
  await delay(200)
  const { targetId, cursor, size = 10 } = params
  seedTarget(targetId)

  const all = commentStoreByTarget[targetId] || []

  // cursor: last item id from previous page
  let startIdx = 0
  if (cursor) {
    const idx = all.findIndex((x) => x.id === cursor)
    startIdx = idx >= 0 ? idx + 1 : 0
  }

  const page = all.slice(startIdx, startIdx + size)
  const nextCursor = startIdx + size < all.length ? page[page.length - 1]?.id : undefined
  return { items: page, next_cursor: nextCursor }
}

export async function mockPostComment(payload: PostCommentReq): Promise<CommentItem> {
  await delay(200)
  const actor = resolveActor(payload.actor)
  seedTarget(payload.targetId)

  const all = commentStoreByTarget[payload.targetId] || []

  let replyTo: CommentItem['replyTo'] = undefined
  if (payload.replyToCommentId) {
    const parent = all.find((x) => x.id === payload.replyToCommentId)
    if (parent) {
      replyTo = {
        commentId: parent.id,
        userId: parent.user.id,
        nickname: parent.user.nickname,
      }
    }
  }

  const item: CommentItem = {
    id: makeId('c'),
    targetId: payload.targetId,
    content: (payload.content || '').trim(),
    createdAt: now(),
    user: {
      id: actor.id,
      nickname: actor.nickname,
      avatar: actor.avatar,
    },
    replyTo,
    likeCount: 0,
    likedByMe: false,
  }

  commentStoreByTarget[payload.targetId] = [item, ...all]

  // create notification for the receiver (mock only; we don't know real owner)
  mockAppendNotification({
    id: makeId('n'),
    user: actor.nickname,
    avatar: actor.avatar,
    timeText: '刚刚',
    type: 'comment_post',
    actionText: replyTo ? '回复了你的评论' : '发表了评论',
    quoteText: item.content,
  })

  return item
}

export async function mockLikeComment(payload: LikeCommentReq): Promise<{ commentId: string; likeCount: number; likedByMe: boolean }> {
  await delay(160)
  const actor = resolveActor(payload.actor)
  seedTarget(payload.targetId)

  const all = commentStoreByTarget[payload.targetId] || []
  const idx = all.findIndex((x) => x.id === payload.commentId)
  if (idx < 0) {
    return { commentId: payload.commentId, likeCount: 0, likedByMe: false }
  }

  const old = all[idx]
  const nextLiked = !old.likedByMe
  const nextCount = Math.max(0, (old.likeCount || 0) + (nextLiked ? 1 : -1))

  all[idx] = { ...old, likedByMe: nextLiked, likeCount: nextCount }
  commentStoreByTarget[payload.targetId] = all

  if (nextLiked) {
    mockAppendNotification({
      id: makeId('n'),
      user: actor.nickname,
      avatar: actor.avatar,
      timeText: '刚刚',
      type: 'like_comment',
      actionText: '赞了你的评论',
      quoteText: old.content,
    })
  }

  return { commentId: payload.commentId, likeCount: nextCount, likedByMe: nextLiked }
}
