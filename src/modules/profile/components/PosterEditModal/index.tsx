/**
 * PosterEditModal - Poster 编辑模态框
 */
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text } from '@tarojs/components'
import { AtInput, AtTextarea, AtButton } from 'taro-ui'
import type { PosterItem, PosterEditForm, EditMode } from '../../types'
import './index.scss'

type Props = {
  open: boolean
  mode: EditMode
  poster: PosterItem | null
  onClose: () => void
  onSubmit: (data: PosterEditForm) => void
}

export default function PosterEditModal({ open, mode, poster, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState('')
  const [mood, setMood] = useState('')
  const [topic, setTopic] = useState('')

  // 当 poster 变化时，更新表单数据
  useEffect(() => {
    if (poster && mode === 'edit') {
      setTitle(poster.title || '')
      setMood(poster.mood || '')
      setTopic(poster.topic || '')
    } else {
      setTitle('')
      setMood('')
      setTopic('')
    }
  }, [poster, mode])

  const handleSubmit = useCallback(() => {
    if (!title.trim() && !mood.trim()) {
      return
    }
    onSubmit({
      title: title.trim(),
      mood: mood.trim(),
      topic: topic.trim() || undefined,
      cover: poster?.cover,
    })
  }, [title, mood, topic, poster, onSubmit])

  if (!open) return null

  return (
    <View className="poster-edit-modal" catchMove>
      <View className="modal-mask" onClick={onClose} />
      <View className="modal-content" catchMove>
        <View className="modal-header">
          <Text className="modal-title">{mode === 'edit' ? '编辑墙纸' : '新建墙纸'}</Text>
          <View className="modal-close" onClick={onClose}>
            <Text>×</Text>
          </View>
        </View>

        <View className="modal-body">
          <View className="form-item">
            <Text className="form-label">标题</Text>
            <AtInput
              name="title"
              type="text"
              placeholder="请输入标题"
              value={title}
              onChange={(val) => setTitle(val as string)}
              border={false}
            />
          </View>

          <View className="form-item">
            <Text className="form-label">心情</Text>
            <AtTextarea
              fixed
              value={mood}
              onChange={(val) => setMood(val)}
              maxLength={200}
              placeholder="分享你的心情..."
              height={120}
            />
          </View>

          <View className="form-item">
            <Text className="form-label">话题（可选）</Text>
            <AtInput
              name="topic"
              type="text"
              placeholder="添加话题标签"
              value={topic}
              onChange={(val) => setTopic(val as string)}
              border={false}
            />
          </View>
        </View>

        <View className="modal-footer">
          <AtButton 
            type="secondary"
            onClick={onClose}
            customStyle={{flex: 1}}
          >
            取消
          </AtButton>
          <AtButton 
            type="primary"
            onClick={handleSubmit}
            customStyle={{flex: 1}}
          >
            保存
          </AtButton>
        </View>
      </View>
    </View>
  )
}
