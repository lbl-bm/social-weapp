// 我的页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useState } from 'react'

export default function useProfileViewModel() {
  const [title] = useState('我的')
  return { title }
}