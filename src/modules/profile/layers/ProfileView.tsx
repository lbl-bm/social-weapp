// Profile 页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import CalendarWall from '../components/CalendarWall'
import WaterfallList, { type WaterfallItem } from '@/components/WaterfallList'
import WaterfallDrawer from '../components/WaterfallDrawer'
import PosterEditModal from '../components/PosterEditModal'
import TodoEditModal from '../components/TodoEditModal'
import type { TodoItem, PosterItem, PosterEditForm, TodoEditForm, EditMode } from '../types'
import '@/components/WaterfallList/index.scss'
import './ProfileView.scss'

type Props = {
  title: string
  loading: boolean
  avatar: string
  nickname: string
  city?: string
  intro?: string
  tags: { id: string; weight: number }[]
  interests: string[]
  date: string
  todos: TodoItem[]
  posters: PosterItem[]
  posterGroups: { date: string; items: PosterItem[] }[]
  posterPreview: PosterItem | null
  modalOpen: boolean
  formText: string
  formRoute: string
  setFormText: (v: string) => void
  setFormRoute: (v: string) => void
  handleDateChange: (v: string) => void
  openPublish: () => void
  closePublish: () => void
  submitPublish: () => void
  loadTodos: (d: string) => Promise<TodoItem[]>
  openPoster: (p: PosterItem) => void
  closePoster: () => void
  handleSettings: () => void
  handleMessage: () => void
  handleCofit: (id: string) => void
  drawerOpen: boolean
  drawerState: 'half' | 'full'
  drawerItem?: any
  setDrawerState: (s: 'half' | 'full') => void
  openDrawerPoster: (p: PosterItem, avatar?: string, nickname?: string) => void
  openDrawerTodolist: (items: TodoItem[], avatar?: string, nickname?: string) => void
  closeDrawer: () => void
  // 内容管理
  handleDeletePoster: (posterId: string) => void
  handleEditPoster: (poster: PosterItem) => void
  handleDeleteTodo: (todoId: string) => void
  handleEditTodo: (todo: TodoItem) => void
  // 编辑模态框
  editingPoster: PosterItem | null
  posterEditMode: EditMode
  closePosterEdit: () => void
  submitPosterEdit: (data: PosterEditForm) => void
  editingTodo: TodoItem | null
  todoEditMode: EditMode
  closeTodoEdit: () => void
  submitTodoEdit: (data: TodoEditForm) => void
}

export default function ProfileView({ 
  avatar, 
  nickname, 
  city, 
  intro, 
  tags, 
  interests, 
  date, 
  todos, 
  posterGroups, 
  modalOpen, 
  handleDateChange, 
  openPublish, 
  closePublish, 
  loadTodos, 
  handleCofit, 
  drawerOpen, 
  drawerState, 
  drawerItem, 
  setDrawerState, 
  openDrawerPoster, 
  openDrawerTodolist, 
  closeDrawer,
  // 内容管理
  handleDeletePoster,
  handleEditPoster,
  handleDeleteTodo,
  handleEditTodo,
  // 编辑模态框
  editingPoster,
  posterEditMode,
  closePosterEdit,
  submitPosterEdit,
  editingTodo,
  todoEditMode,
  closeTodoEdit,
  submitTodoEdit,
}: Props) {
  const dm = ['今天天气不错，记录一下心情', '跑步5公里，坚持就是胜利', '看展览，收集灵感', '读书30分钟，保持专注', '摄影练习，光影观察']
  const dmOffsets = React.useMemo(() => dm.map((_, i) => (i % 3) * 40 + ((i * 37) % 80)), [dm])
  return (
    <View className="profile-container">
      <View className="profile-header">
        <View className="ph-left">
          {avatar ? <Image className="ph-avatar" src={avatar} mode="aspectFill" /> : <View className="ph-avatar placeholder" />}
          <View className="ph-meta">
            <Text className="ph-name">{nickname}</Text>
            {!!city && <Text className="ph-sub">{city}</Text>}
            {!!intro && <Text className="ph-intro">{intro}</Text>}
          </View>
        </View>
        <View className="profile-tags">
          {(tags.length ? tags : interests.map((s) => ({ id: s, weight: 1 }))).slice(0, 8).map((t: any, i: number) => (
            <View key={`${t.id}-${i}`} className="tag">
              <Text>{t.id}</Text>
              {!!t.weight && <Text className="tag-weight">×{t.weight}</Text>}
            </View>
          ))}
        </View>
      </View>


      <CalendarWall currentDate={date} loadItems={loadTodos} onPickDate={(d) => handleDateChange(d)} onPublishToday={openPublish} />

      <View className="profile-danmaku">
        <View className="dm-title"><Text>留言板</Text></View>
        {[0, 1, 2].map((line) => (
          <View key={line} className="dm-line">
            <View className="dm-track" style={{ animationDuration: `${14 + line * 4}s` }}>
              {dm.concat(dm).map((t, i) => {
                const idx = i % dm.length
                const ml = dmOffsets[idx]
                return (
                  <View key={`${line}-${i}`} className="dm-item" style={{ marginLeft: `${ml}px` }}>
                    <Text>{t}</Text>
                  </View>
                )
              })}
            </View>
          </View>
        ))}
      </View>

      <View className="poster-section">
        {posterGroups.map((g) => {
          const items: WaterfallItem[] = []
          g.items.forEach((p) => {
            items.push({ id: p.id, type: 'poster', image: p.cover || '', title: p.title || p.mood || '墙纸 ', authorAvatar: avatar, authorName: nickname, onClick: () => openDrawerPoster(p, avatar, nickname) })
          })
          if (g.date === date && todos.length > 0) {
            items.push({ id: `todo-${g.date}`, type: 'todolist', title: 'to-do-list', items: todos, onCofit: handleCofit, authorAvatar: avatar, authorName: nickname, onClick: () => openDrawerTodolist(todos, avatar, nickname) })
          }
          return (
            <View key={g.date} className="poster-group">
              <Text className="poster-date">{g.date}</Text>
              <WaterfallList items={items} columns={2} />
            </View>
          )
        })}
        {!posterGroups.length && <View className="wall-empty"><Text>暂无墙纸 </Text></View>}
      </View>

      <WaterfallDrawer 
        open={drawerOpen} 
        state={drawerState} 
        item={drawerItem} 
        onStateChange={setDrawerState} 
        onClose={closeDrawer}
        onEditPoster={handleEditPoster}
        onDeletePoster={handleDeletePoster}
        onEditTodo={handleEditTodo}
        onDeleteTodo={handleDeleteTodo}
      />

      {/* Poster 编辑模态框 */}
      <PosterEditModal
        open={!!editingPoster}
        mode={posterEditMode}
        poster={editingPoster}
        onClose={closePosterEdit}
        onSubmit={submitPosterEdit}
      />

      {/* TodoList 编辑模态框 */}
      <TodoEditModal
        open={!!editingTodo}
        mode={todoEditMode}
        todo={editingTodo}
        onClose={closeTodoEdit}
        onSubmit={submitTodoEdit}
      />

      <View className="todolist-list"></View>

      {modalOpen && (
        <View className="modal-mask" onClick={closePublish} />
      )}
    </View>
  )
}
