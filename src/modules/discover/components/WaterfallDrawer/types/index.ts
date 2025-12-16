/**
 * Discover 模块的抽屉详情卡片类型定义
 */

export type Todo = { 
  id: string
  text: string
  route?: string
  cofit?: number 
}

export type DrawerItem =
  | { type: 'poster'; id: string; image?: string; title?: string; authorAvatar?: string; authorName?: string }
  | { type: 'todolist'; id: string; title?: string; items?: Todo[]; authorAvatar?: string; authorName?: string }
  | { type: 'profile'; avatar?: string; nickname?: string; intro?: string; city?: string; tags?: { id: string; weight: number }[]; interests?: string[] }
  | { type: 'campaign'; title?: string; description?: string; banner?: string; body?: string[]; tips?: string[]; timeline?: { title: string; desc: string }[]; ctaText?: string }
