/**
 * PublishEntryDrawer 组件的类型定义
 */

/**
 * 抽屉状态
 */
export type DrawerState = 'half' | 'full'

/**
 * 发布步骤
 */
export type PublishStep = 'entry' | 'poster' | 'mood'

/**
 * 位置信息
 */
export type Location = {
  latitude: number
  longitude: number
}

/**
 * 发布范围
 */
export type PublishScope = 'activity' | 'topic' | 'profile'

/**
 * 贴墙纸表单数据
 */
export type PosterFormData = {
  title: string
  text: string
  image: string
  useLocation: boolean
  location: Location | null
  scope: PublishScope
}

/**
 * 心情动态表单数据
 */
export type MoodFormData = {
  title: string
  text: string
  useLocation: boolean
  location: Location | null
  durationIdx: number
  scope: PublishScope
}

/**
 * 贴墙纸发布数据
 */
export type PosterPayload = {
  type: 'poster'
  date?: string
  title?: string
  text?: string
  image?: string
  location?: Location
  scope?: PublishScope
}

/**
 * 心情动态发布数据
 */
export type MoodPayload = {
  type: 'mood'
  date?: string
  text?: string
  durationHours?: number
  location?: Location
  scope?: PublishScope
}

/**
 * 组件 Props
 */
export type PublishEntryDrawerProps = {
  /** 是否打开抽屉 */
  open: boolean
  /** 抽屉状态 */
  state: DrawerState
  /** 是否减少动画 */
  reduceMotion?: boolean
  /** 默认日期 */
  defaultDate?: string
  /** 状态变化回调 */
  onStateChange: (state: DrawerState) => void
  /** 关闭回调 */
  onClose: () => void
  /** 提交贴墙纸回调 */
  onSubmitPoster?: (payload: PosterPayload) => void
  /** 提交心情动态回调 */
  onSubmitMood?: (payload: MoodPayload) => void
}

/**
 * ViewModel 返回值类型
 */
export type PublishEntryDrawerViewModel = {
  /** 是否渲染卡片 */
  renderCard: boolean
  /** 是否动画打开 */
  animOpen: boolean
  /** 遮罩透明度 */
  maskOpacity: number
  /** 当前步骤 */
  step: PublishStep
  /** 贴墙纸表单数据 */
  posterForm: PosterFormData
  /** 心情动态表单数据 */
  moodForm: MoodFormData
  /** 持续时间选项 */
  durationRange: string[]
  /** 切换到贴墙纸页面 */
  goToPoster: () => void
  /** 切换到心情动态页面 */
  goToMood: () => void
  /** 返回入口页面 */
  goToEntry: () => void
  /** 更新贴墙纸标题 */
  updatePosterTitle: (v: string) => void
  /** 更新贴墙纸文本 */
  updatePosterText: (v: string) => void
  /** 更新贴墙纸范围 */
  updatePosterScope: (s: PublishScope) => void
  /** 选择图片 */
  chooseImage: () => void
  /** 切换贴墙纸位置 */
  togglePosterLocation: (on: boolean) => void
  /** 更新心情标题 */
  updateMoodTitle: (v: string) => void
  /** 更新心情文本 */
  updateMoodText: (v: string) => void
  /** 更新心情范围 */
  updateMoodScope: (s: PublishScope) => void
  /** 切换心情位置 */
  toggleMoodLocation: (on: boolean) => void
  /** 更改持续时间 */
  changeDuration: (idx: number) => void
  /** 提交贴墙纸 */
  submitPoster: () => void
  /** 提交心情动态 */
  submitMood: () => void
  /** 触摸开始 */
  handleTouchStart: (e: any) => void
  /** 触摸结束 */
  handleTouchEnd: (e: any) => void
}
