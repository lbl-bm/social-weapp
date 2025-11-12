// 消息提醒页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useState } from 'react'

export default function useNotificationsViewModel() {
  const [title] = useState('互动')
  return { title }
}