import { get, post } from '@/services/api'
import { USE_MOCK } from '@/config'
import { mockFetchComments, mockLikeComment, mockPostComment } from '@/mocks'

export type CommentUser = {
  id: string
  nickname: string
  avatar?: string
}

export type CommentItem = {
  id: string
  targetId: string
  content: string
  createdAt: number
  user: CommentUser
  replyTo?: {
    commentId: string
    userId: string
    nickname: string
  }
  likeCount: number
  likedByMe?: boolean
}

export type CommentListResponse = {
  items: CommentItem[]
  next_cursor?: string
}

export async function fetchComments(params: { targetId: string; cursor?: string; size?: number }): Promise<CommentListResponse> {
  if (USE_MOCK) {
    return mockFetchComments(params)
  }
  return get<CommentListResponse>('/v1/comments', params)
}

export async function postComment(payload: {
  targetId: string
  content: string
  replyToCommentId?: string
  actor?: { id?: string; nickname?: string; avatar?: string }
}): Promise<CommentItem> {
  if (USE_MOCK) {
    return mockPostComment(payload)
  }
  return post<CommentItem>('/v1/comments', payload)
}

export async function likeComment(payload: {
  targetId: string
  commentId: string
  actor?: { id?: string; nickname?: string; avatar?: string }
}): Promise<{ commentId: string; likeCount: number; likedByMe: boolean }> {
  if (USE_MOCK) {
    return mockLikeComment(payload)
  }
  return post<{ commentId: string; likeCount: number; likedByMe: boolean }>('/v1/comments/like', payload)
}
