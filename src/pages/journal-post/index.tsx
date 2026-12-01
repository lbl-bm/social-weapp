import React, { useState } from 'react'
import Taro, { useRouter } from '@tarojs/taro'
import { Button, Text, Textarea, View } from '@tarojs/components'
import { Avatar, Icon, PostBody } from '@/modules/heartwall/components'
import {
  allPosts,
  addReply,
  readReplies,
  readFlags,
  toggleFlag,
} from '@/modules/heartwall/storage'
import '@/modules/heartwall/wall.scss'

export default function WallDetail() {
  const id = useRouter().params.id || ''
  const post = allPosts().find((item) => item.id === id)
  const [saved, setSaved] = useState(() => readFlags('saved').includes(id))
  const [replies, setReplies] = useState(() => readReplies(id))
  const [draft, setDraft] = useState('')
  const back = () => {
    if (Taro.getCurrentPages().length > 1) Taro.navigateBack()
    else Taro.reLaunch({ url: '/pages/discover/index' })
  }
  if (!post)
    return (
      <View className="hw hw-empty">
        <Text>这条动态已下架</Text>
        <Button className="hw-primary" onClick={back}>
          返回心墙
        </Button>
      </View>
    )
  function save() {
    try {
      setSaved(toggleFlag('saved', id).includes(id))
    } catch {
      Taro.showToast({ title: '收藏未保存', icon: 'none' })
    }
  }
  function submit() {
    if (!draft.trim()) return
    try {
      setReplies(addReply(id, draft.trim()))
      setDraft('')
    } catch {
      Taro.showToast({ title: '评论未保存，请重试', icon: 'none' })
    }
  }
  return (
    <View className="hw hw-detail">
      <View className="hw-head">
        <Button className="hw-back" onClick={back}>
          <Icon name="back" />
          心墙
        </Button>
        <Button
          className={'hw-action' + (saved ? ' active' : '')}
          aria-pressed={saved}
          onClick={save}
        >
          <Icon name="save" />
          {saved ? '已收藏' : '收藏'}
        </Button>
      </View>
      <View className="hw-detail-post">
        <View className="hw-meta">
          <Avatar name={post.author} />
          <Text className="hw-author">{post.author}</Text>
          <Text className="hw-time">{post.time}</Text>
          <Text className="hw-kind">{post.kind}</Text>
        </View>
        <PostBody post={post} />
      </View>
      <View className="hw-comments">
        <View className="hw-heading">
          <Text className="hw-subtitle">评论</Text>
          <Text className="hw-count">
            {post.replies.length + replies.length}
          </Text>
        </View>
        {[
          ...post.replies.map((text, i) => ({
            id: 'seed-' + i,
            text,
            author: ['空行', '留白'][i % 2],
          })),
          ...replies.map((reply) => ({ ...reply, author: '我' })),
        ].map((reply) => (
          <View key={reply.id} className="hw-comment">
            <Avatar name={reply.author} />
            <View>
              <Text className="hw-author">{reply.author}</Text>
              <Text className="hw-comment-text">{reply.text}</Text>
            </View>
          </View>
        ))}
        {!post.replies.length && !replies.length && (
          <Text className="hw-muted">还没有评论</Text>
        )}
        <View className="hw-composer">
          <Textarea
            className="hw-textarea"
            maxlength={240}
            placeholder="写条评论…"
            value={draft}
            onInput={(e) => setDraft(e.detail.value)}
          />
          <View className="hw-row">
            <Text className="hw-muted">仅保存到此设备</Text>
            <Button
              className="hw-primary"
              disabled={!draft.trim()}
              onClick={submit}
            >
              发送
            </Button>
          </View>
        </View>
      </View>
    </View>
  )
}
