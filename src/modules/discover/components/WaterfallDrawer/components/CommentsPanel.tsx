import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Input } from '@tarojs/components'
import { fetchComments, likeComment, postComment, type CommentItem } from '@/modules/discover/services/CommentService'
import { useAppSelector } from '@/store/hooks'
import '../styles/index.scss'

type Props = {
  targetId: string
}

export default function CommentsPanel({ targetId }: Props) {
  const isLoggedIn = useAppSelector((s) => s.user.isLoggedIn)
  const userInfo = useAppSelector((s) => s.user.userInfo)

  const actor = useMemo(() => ({ id: userInfo?.id, nickname: userInfo?.nickname, avatar: userInfo?.avatar }), [userInfo])

  const [items, setItems] = useState<CommentItem[]>([])
  const [cursor, setCursor] = useState<string | undefined>(undefined)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(true)

  const [inputValue, setInputValue] = useState('')
  const [posting, setPosting] = useState(false)

  const [replyTo, setReplyTo] = useState<CommentItem | null>(null)

  const requireLogin = useCallback(() => {
    if (isLoggedIn) return true
    Taro.reLaunch({ url: '/pages/login/index' })
    return false
  }, [isLoggedIn])

  const loadFirstPage = useCallback(async () => {
    if (!targetId) return
    try {
      setLoading(true)
      const resp = await fetchComments({ targetId, cursor: undefined, size: 10 })
      setItems(resp.items || [])
      setCursor(resp.next_cursor)
      setHasMore(!!resp.next_cursor)
    } catch {
      setItems([])
      setCursor(undefined)
      setHasMore(false)
    } finally {
      setLoading(false)
    }
  }, [targetId])

  const loadMore = useCallback(async () => {
    if (!targetId) return
    if (!hasMore || loadingMore || !cursor) return
    try {
      setLoadingMore(true)
      const resp = await fetchComments({ targetId, cursor, size: 10 })
      setItems((prev) => [...prev, ...(resp.items || [])])
      setCursor(resp.next_cursor)
      setHasMore(!!resp.next_cursor)
    } catch {
      return
    } finally {
      setLoadingMore(false)
    }
  }, [cursor, hasMore, loadingMore, targetId])

  useEffect(() => {
    loadFirstPage()
  }, [loadFirstPage])

  const handleSend = useCallback(async () => {
    if (!requireLogin()) return
    const content = (inputValue || '').trim()
    if (!content) return

    try {
      setPosting(true)
      const created = await postComment({
        targetId,
        content,
        replyToCommentId: replyTo?.id,
        actor,
      })
      setItems((prev) => [created, ...prev])
      setInputValue('')
      setReplyTo(null)
      Taro.showToast({ title: '已发送', icon: 'success' })
    } catch {
      return
    } finally {
      setPosting(false)
    }
  }, [actor, inputValue, replyTo, requireLogin, targetId])

  const handleToggleLike = useCallback(async (commentId: string) => {
    if (!requireLogin()) return

    let optimisticLiked: boolean | undefined
    let optimisticCount: number | undefined

    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== commentId) return it
        const nextLiked = !it.likedByMe
        const nextCount = Math.max(0, (it.likeCount || 0) + (nextLiked ? 1 : -1))
        optimisticLiked = nextLiked
        optimisticCount = nextCount
        return { ...it, likedByMe: nextLiked, likeCount: nextCount }
      })
    )

    try {
      const resp = await likeComment({ targetId, commentId, actor })
      setItems((prev) => prev.map((it) => (it.id === resp.commentId ? { ...it, likeCount: resp.likeCount, likedByMe: resp.likedByMe } : it)))
    } catch {
      if (optimisticLiked == null || optimisticCount == null) return
      setItems((prev) =>
        prev.map((it) => {
          if (it.id !== commentId) return it
          const rollbackLiked = !optimisticLiked
          const rollbackCount = Math.max(0, (optimisticCount || 0) + (rollbackLiked ? 1 : -1))
          return { ...it, likedByMe: rollbackLiked, likeCount: rollbackCount }
        })
      )
    }
  }, [actor, requireLogin, targetId])

  const placeholder = replyTo ? `回复 ${replyTo.user.nickname}` : '发表评论'

  return (
    <View className="wd-comments">
      <View className="wd-comments-head">
        <Text className="wd-section-title">评论</Text>
        <Text className="wd-comments-sub">{items.length}</Text>
      </View>

      <View className="wd-comments-content">
        {loading ? (
          <View className="wd-comments-loading"><Text>加载中...</Text></View>
        ) : items.length === 0 ? (
          <View className="wd-comments-empty"><Text>还没有评论，来抢沙发吧</Text></View>
        ) : (
          <View className="wd-comments-list">
            {items.map((it) => (
              <View key={it.id} className="wd-comment-item">
                <View className="wd-comment-avatar" style={{ backgroundImage: it.user.avatar ? `url(${it.user.avatar})` : undefined }} />
                <View className="wd-comment-body">
                  <View className="wd-comment-meta">
                    <Text className="wd-comment-name">{it.user.nickname}</Text>
                    {!!it.replyTo && <Text className="wd-comment-reply">回复 {it.replyTo.nickname}</Text>}
                  </View>
                  <Text className="wd-comment-content">{it.content}</Text>
                  <View className="wd-comment-actions">
                    <View className={it.likedByMe ? 'wd-comment-like liked' : 'wd-comment-like'} onClick={() => handleToggleLike(it.id)}>
                      <Text>赞 {it.likeCount || 0}</Text>
                    </View>
                    <View className="wd-comment-reply-btn" onClick={() => setReplyTo(it)}>
                      <Text>回复</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            {hasMore && (
              <View className="wd-comments-more" onClick={loadMore}>
                <Text>{loadingMore ? '加载中...' : '加载更多'}</Text>
              </View>
            )}
          </View>
        )}
      </View>

      {replyTo && (
        <View className="wd-replying">
          <Text className="wd-replying-text">正在回复：{replyTo.user.nickname}</Text>
          <View className="wd-replying-cancel" onClick={() => setReplyTo(null)}>
            <Text>取消</Text>
          </View>
        </View>
      )}

      <View className="wd-comment-input">
        <Input
          className="wd-comment-input-box"
          value={inputValue}
          placeholder={placeholder}
          onInput={(e) => setInputValue(e.detail.value)}
          confirmType="send"
          onConfirm={handleSend}
        />
        <View className={posting ? 'wd-comment-send disabled' : 'wd-comment-send'} onClick={posting ? undefined : handleSend}>
          <Text>{posting ? '发送中' : '发送'}</Text>
        </View>
      </View>
    </View>
  )
}
