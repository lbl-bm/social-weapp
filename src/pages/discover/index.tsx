// Discover 页面：页面装配 ViewModel 与 View，并使用统一布局包装
import React from 'react'
import { DiscoverView, useDiscoverViewModel } from '../../modules/discover'
import { withLayout } from '../layouts'

function DiscoverPage() {
  const vm = useDiscoverViewModel()
  return <DiscoverView {...vm} />
}

export default withLayout(DiscoverPage, {
  type: 'tab',
  // TabLayout 当前仅支持 'home' | 'wall'，此处不传 activeTab，保持布局一致
})