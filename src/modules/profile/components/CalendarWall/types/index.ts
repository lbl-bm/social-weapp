/**
 * CalendarWall 组件的类型定义
 */

export type TodoItem = {
  id: string
  text: string
  route?: string
  date: string
}

/**
 * CalendarWall 组件的 Props
 */
export type CalendarWallProps = {
  /** 当前选中的日期 */
  currentDate: string
  /** 加载指定日期的待办事项 */
  loadItems: (date: string) => Promise<TodoItem[]>
  /** 日期选择回调 */
  onPickDate: (date: string) => void
  /** 提交发布回调（由上层提供真正的发布逻辑） */
  onPublish?: (type: 'poster' | 'mood' | 'todo', payload: any) => Promise<void>
}

/**
 * CalendarWall ViewModel 的返回值类型
 */
export type CalendarWallViewModel = {
  /** 是否展开为月视图 */
  expanded: boolean
  /** 显示的日期列表 */
  days: string[]
  /** 月份标签文本 */
  monthLabel: string
  /** 今日日期字符串 */
  todayStr: string
  /** 切换展开/收起 */
  toggle: () => void
  /** 切换到上一周/上一月 */
  prevRange: () => void
  /** 切换到下一周/下一月 */
  nextRange: () => void
  /** 发布模态框打开状态 */
  modalOpen: boolean
  /** 发布模态框类型 */
  modalType: 'poster' | 'mood' | 'todo'
  /** 关闭发布模态框 */
  closeModal: () => void
  /** 打开发布模态框 */
  openPublishModal: (type: 'poster' | 'mood' | 'todo') => void
  /** 提交发布 */
  handleSubmit: (payload: any) => Promise<void>
  /** 提交中状态 */
  submitting: boolean
}
