/**
 * 搜索页面
 * 使用 Search 模块的 MVVM 架构
 */

import React from 'react'
import { withLayout } from '../layouts'
import { SearchView, useSearchViewModel } from '@/modules/search'
import './index.scss'

function SearchPage() {
  // 初始化 ViewModel
  const vm = useSearchViewModel()
  
  // 渲染 View
  return <SearchView {...vm} />
}

export default withLayout(SearchPage)
