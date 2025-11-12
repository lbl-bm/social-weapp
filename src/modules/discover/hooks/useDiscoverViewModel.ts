// 发现页的 ViewModel：负责页面状态与交互（当前为占位实现）
import { useState } from 'react'

export default function useDiscoverViewModel() {
  // 标题
  const [title] = useState('首页')

  // 暴露给视图的属性与方法（当前仅标题）
  return { title }
}