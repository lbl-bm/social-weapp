/**
 * PosterEditModal - Poster 编辑模态框
 */
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text } from '@tarojs/components'
import Input from '@/components/common/Form/Input'
import Textarea from '@/components/common/Form/Textarea'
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
    <View className="poster-edit-modal">
      <View className="modal-mask" onClick={onClose} />
      <View className="modal-content">
        <View className="modal-header">
          <Text className="modal-title">{mode === 'edit' ? '编辑墙纸' : '新建墙纸'}</Text>
          <View className="modal-close" onClick={onClose}>
            <Text>×</Text>
          </View>
        </View>

        <View className="modal-body">
          <View className="form-item">
            <Text className="form-label">标题</Text>
            <Input
              value={title}
              placeholder="请输入标题"
              onInput={setTitle}
            />
          </View>

          <View className="form-item">
            <Text className="form-label">心情</Text>
            <Textarea
              value={mood}
              placeholder="分享你的心情..."
              onInput={setMood}
            />
          </View>

          <View className="form-item">
            <Text className="form-label">话题（可选）</Text>
            <Input
              value={topic}
              placeholder="添加话题标签"
              onInput={setTopic}
            />
          </View>
        </View>

        <View className="modal-footer">
          <View className="modal-btn secondary" onClick={onClose}>
            <Text>取消</Text>
          </View>
          <View className="modal-btn primary" onClick={handleSubmit}>
            <Text>保存</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
