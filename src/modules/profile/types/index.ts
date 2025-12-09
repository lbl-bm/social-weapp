export type ProfileMe = {
  id: string
  nickname: string
  avatar: string
  city?: string
  intro?: string
  interests?: string[]
  tags?: { id: string; weight: number }[]
}

export type PosterItem = {
  id: string
  cover?: string
  title?: string
  mood?: string
  topic?: string
  stats?: { likes: number; comments: number }
  date: string
}

export type TodoItem = {
  id: string
  text: string
  route?: string
  date: string
  cofit?: number
}

/**
 * 心情动态数据
 */
export type MoodItem = {
  id: string
  title?: string
  text: string
  durationHours?: number
  useLocation?: boolean
  scope?: 'activity' | 'topic' | 'profile'
  date: string
}

/**
 * 编辑模式枚举
 */
export type EditMode = 'create' | 'edit'

/**
 * Poster 编辑表单数据
 */
export type PosterEditForm = {
  title: string
  mood: string
  topic?: string
  cover?: string
}

/**
 * TodoList 编辑表单数据
 */
export type TodoEditForm = {
  text: string
  route?: string
}

/**
 * 心情动态编辑表单数据
 */
export type MoodEditForm = {
  title?: string
  text: string
  durationHours?: number
  useLocation?: boolean
  scope?: 'activity' | 'topic' | 'profile'
}
