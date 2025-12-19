/**
 * 评论服务
 */

import { get, post, put, del } from './api'
import type { Comment, CreateCommentParams, PaginationParams, PaginationResponse } from '@/types'
import { USE_MOCK } from '@/config'
import { mockFetchComments, mockCreateComment, mockLikeComment, mockDeleteComment } from '@/mocks/comments'

/**
 * 获取评论列表
 */
export async function fetchComments(
  postId: string,
  params?: PaginationParams
): Promise<PaginationResponse<Comment>> {
  if (USE_MOCK) {
    return mockFetchComments(postId, params)
  }

  return get<PaginationResponse<Comment>>(`/v1/posts/${postId}/comments`, params)
}

/**
 * 创建评论
 */
export async function createComment(params: CreateCommentParams): Promise<Comment> {
  if (USE_MOCK) {
    return mockCreateComment(params)
  }

  return post<Comment>('/v1/comments', params)
}

/**
 * 点赞评论
 */
export async function likeComment(commentId: string): Promise<{ liked: boolean; count: number }> {
  if (USE_MOCK) {
    return mockLikeComment(commentId)
  }

  return post<{ liked: boolean; count: number }>(`/v1/comments/${commentId}/like`)
}

/**
 * 取消点赞评论
 */
export async function unlikeComment(commentId: string): Promise<{ liked: boolean; count: number }> {
  if (USE_MOCK) {
    return mockLikeComment(commentId)
  }

  return del<{ liked: boolean; count: number }>(`/v1/comments/${commentId}/like`)
}

/**
 * 删除评论
 */
export async function deleteComment(commentId: string): Promise<void> {
  if (USE_MOCK) {
    return mockDeleteComment(commentId)
  }

  return del(`/v1/comments/${commentId}`)
}
