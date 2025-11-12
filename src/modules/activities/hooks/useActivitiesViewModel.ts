// 活动页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useState } from 'react'

export default function useActivitiesViewModel() {
  const [title] = useState('发现')
  return { title }
}