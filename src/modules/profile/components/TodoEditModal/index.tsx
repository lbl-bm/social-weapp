/**
 * TodoEditModal - TodoList 编辑模态框
 */
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text } from '@tarojs/components'
import Input from '@/components/common/Form/Input'
import type { TodoItem, TodoEditForm, EditMode } from '../../types'
import './index.scss'

type Props = {
  open: boolean
  mode: EditMode
  todo: TodoItem | null
  onClose: () => void
  onSubmit: (data: TodoEditForm) => void
}

export default function TodoEditModal({ open, mode, todo, onClose, onSubmit }: Props) {
  const [text, setText] = useState('')
  const [route, setRoute] = useState('')

  // 当 todo 变化时，更新表单数据
  useEffect(() => {
    if (todo && mode === 'edit') {
      setText(todo.text || '')
      setRoute(todo.route || '')
    } else {
      setText('')
      setRoute('')
    }
  }, [todo, mode])

  const handleSubmit = useCallback(() => {
    if (!text.trim()) {
      return
    }
    onSubmit({
      text: text.trim(),
      route: route.trim() || undefined,
    })
  }, [text, route, onSubmit])

  if (!open) return null

  return (
    <View className="todo-edit-modal">
      <View className="modal-mask" onClick={onClose} />
      <View className="modal-content">
        <View className="modal-header">
          <Text className="modal-title">{mode === 'edit' ? '编辑待办' : '新建待办'}</Text>
          <View className="modal-close" onClick={onClose}>
            <Text>×</Text>
          </View>
        </View>

        <View className="modal-body">
          <View className="form-item">
            <Text className="form-label">内容</Text>
            <Input
              value={text}
              placeholder="请输入待办内容"
              onInput={setText}
            />
          </View>

          <View className="form-item">
            <Text className="form-label">路线（可选）</Text>
            <Input
              value={route}
              placeholder="添加路线信息"
              onInput={setRoute}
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
