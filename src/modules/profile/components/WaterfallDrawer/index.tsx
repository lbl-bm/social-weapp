/**
 * WaterfallDrawer - Profile 模块专用抽屉组件
 * 负责渲染 Poster 和 TodoList 的详情卡片，支持编辑和删除操作
 */
import React from 'react'
import { View, Text } from '@tarojs/components'
import DrawerContainer, { type DrawerState } from '@/components/DrawerContainer'
import PosterDetailCard from './components/PosterDetailCard'
import TodolistDetailCard from './components/TodolistDetailCard'
import type { DrawerItem, Todo } from './types'
import type { PosterItem, TodoItem } from '../../types'
import './styles/index.scss'

type Props = {
  open: boolean
  state: DrawerState
  item?: DrawerItem | null
  reduceMotion?: boolean
  onStateChange: (next: DrawerState) => void
  onClose: () => void
  // 管理功能
  onEditPoster?: (poster: PosterItem) => void
  onDeletePoster?: (posterId: string) => void
  onEditTodo?: (todo: TodoItem) => void
  onDeleteTodo?: (todoId: string) => void
}

export default function WaterfallDrawer({ 
  open, 
  state, 
  item, 
  reduceMotion = false, 
  onStateChange, 
  onClose,
  onEditPoster,
  onDeletePoster,
  onEditTodo,
  onDeleteTodo,
}: Props) {
  return (
    <DrawerContainer 
      open={open} 
      state={state} 
      reduceMotion={reduceMotion} 
      onStateChange={onStateChange} 
      onClose={onClose}
    >
      {item?.type === 'poster' && (
        <>
          <PosterDetailCard 
            image={item.image} 
            title={item.title} 
            authorAvatar={item.authorAvatar} 
            authorName={item.authorName} 
          />
          {/* 操作按钮 */}
          <View className="drawer-actions">
            {onEditPoster && (
              <View 
                className="action-btn edit" 
                onClick={() => onEditPoster({ 
                  id: item.id || '', 
                  cover: item.image, 
                  title: item.title, 
                  mood: item.title,
                  date: '' 
                })}
              >
                <Text>编辑</Text>
              </View>
            )}
            {onDeletePoster && (
              <View 
                className="action-btn delete" 
                onClick={() => onDeletePoster(item.id || '')}
              >
                <Text>删除</Text>
              </View>
            )}
          </View>
        </>
      )}
      {item?.type === 'todolist' && (
        <>
          <TodolistDetailCard 
            title={item.title} 
            items={item.items} 
            authorAvatar={item.authorAvatar} 
            authorName={item.authorName} 
          />
          <View className="drawer-actions">
            {onEditTodo && item.items && item.items.length > 0 && (
              <View 
                className="action-btn edit" 
                onClick={() => onEditTodo({
                    id: item.items![0].id,
                    text: item.items![0].text || '',
                    route: item.items![0].route,
                    date: '', // 需要外部传入或不使用
                    mood: '' // 
                })}
              >
                <Text>编辑</Text>
              </View>
            )}
            {onDeleteTodo && (
              <View 
                className="action-btn delete" 
                onClick={() => onDeleteTodo(item.id || '')}
              >
                <Text>删除</Text>
              </View>
            )}
          </View>
        </>
      )}
    </DrawerContainer>
  )
}

// 导出类型
export type { DrawerItem, Todo } from './types'
export type { DrawerState } from '@/components/DrawerContainer'
