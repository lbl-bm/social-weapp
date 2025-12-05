/**
 * Profile 模块的抽屉详情卡片类型定义
 */

export type Todo = { 
  id: string
  text: string
  route?: string
  cofit?: number 
}

export type DrawerItem =
  | { type: 'poster'; id?: string; image?: string; title?: string; authorAvatar?: string; authorName?: string }
  | { type: 'todolist'; title?: string; items?: Todo[]; authorAvatar?: string; authorName?: string }
