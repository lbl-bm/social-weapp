/**
 * TodoEditModal - TodoList 编辑模态框
 */
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text } from '@tarojs/components'
import { AtInput, AtButton } from 'taro-ui'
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
      completed: todo?.completed || false,
    })
  }, [text, route, todo, onSubmit])

  if (!open) return null

  return (
    <View className="todo-edit-modal" catchMove>
      <View className="modal-mask" onClick={onClose} />
      <View className="modal-content" catchMove>
        <View className="modal-header">
          <Text className="modal-title">{mode === 'edit' ? '编辑待办' : '新建待办'}</Text>
          <View className="modal-close" onClick={onClose}>
            <Text>×</Text>
          </View>
        </View>

        <View className="modal-body">
          <View className="form-item">
            <Text className="form-label">待办内容</Text>
            <AtInput
              name="text"
              type="text"
              placeholder="请输入待办内容"
              value={text}
              onChange={(val) => setText(val as string)}
              border={false}
            />
          </View>

          <View className="form-item">
            <Text className="form-label">路线（可选）</Text>
            <AtInput
              name="route"
              type="text"
              placeholder="添加路线信息"
              value={route}
              onChange={(val) => setRoute(val as string)}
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
