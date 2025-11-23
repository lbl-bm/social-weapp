// 我的页的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text, Image, Textarea, Input } from '@tarojs/components'
import CalendarWall from '@/components/CalendarWall'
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
  todos: { id: string; text: string; route?: string; date: string }[]
  modalOpen: boolean
  formText: string
  formRoute: string
  setFormText: (v: string) => void
  setFormRoute: (v: string) => void
  handleDateChange: (v: string) => void
  openPublish: () => void
  closePublish: () => void
  submitPublish: () => void
  loadTodos: (d: string) => Promise<{ id: string; text: string; route?: string; date: string }[]>
  handleSettings: () => void
  handleMessage: () => void
}

export default function ProfileView({ title, loading, avatar, nickname, city, intro, tags, interests, date, todos, modalOpen, formText, formRoute, setFormText, setFormRoute, handleDateChange, openPublish, closePublish, submitPublish, loadTodos, handleSettings, handleMessage }: Props) {
  const dm = ['今天天气不错，记录一下心情', '跑步5公里，坚持就是胜利', '看展览，收集灵感', '读书30分钟，保持专注', '摄影练习，光影观察']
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
        <View className="ph-tags">
          {tags.map((t) => (
            <View key={t.id} className="tag"><Text>{t.id}</Text></View>
          ))}
          {!tags.length && interests.map((s, i) => (
            <View key={i} className="tag"><Text>{s}</Text></View>
          ))}
        </View>
      </View>


      <CalendarWall currentDate={date} loadItems={loadTodos} onPickDate={(d) => handleDateChange(d)} onPublishToday={openPublish} />

      <View className="profile-danmaku">
        <View className="dm-track">
          {dm.concat(dm).map((t, i) => (
            <View key={i} className="dm-item"><Text>{t}</Text></View>
          ))}
        </View>
      </View>

      <View className="todolist-list">
        {todos.map((it) => {
          const text = it.text || ''
          const title = text.length > 12 ? text.slice(0, 12) : text
          const content = text.length > 12 ? text.slice(12) : ''
          return (
            <View key={it.id} className="todo-card">
              <View className="todo-header">
                <Text className="todo-title">{title}</Text>
                {!!it.route && <Text className="todo-location">{it.route}</Text>}
              </View>
              {!!content && <Text className="todo-content">{content}</Text>}
            </View>
          )
        })}
        {!todos.length && <View className="wall-empty"><Text>暂无事项</Text></View>}
      </View>

      {modalOpen && (
        <View className="modal-mask" onClick={closePublish} />
      )}
      <View className={`modal ${modalOpen ? 'open' : ''}`}>
        <View className="modal-body">
          <Text className="modal-title">发布入口</Text>
          <Textarea className="modal-text" value={formText} onInput={(e) => setFormText((e.detail as any).value)} placeholder="记录今天的心情或待办" />
          <Input className="modal-route" value={formRoute} onInput={(e) => setFormRoute((e.detail as any).value)} placeholder="路线占位（可选）" />
          <View className="modal-actions">
            <View className="modal-btn cancel" onClick={closePublish}><Text>取消</Text></View>
            <View className="modal-btn submit" onClick={submitPublish}><Text>提交</Text></View>
          </View>
        </View>
      </View>
    </View>
  )
}