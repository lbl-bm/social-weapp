// Home 页面（MVVM：页面作为 ViewModel 与 View 的装配者）
import React from 'react'
import HomeView from '../../modules/home/view/HomeView'
import useHomeViewModel from '../../modules/home/viewmodel/useHomeViewModel'
import { withLayout } from '../layouts'

function HomePage() {
  const vm = useHomeViewModel()
  return <HomeView {...vm} />
}

// 使用TabLayout布局包装首页
export default withLayout(HomePage, {
  type: 'tab',
  activeTab: 'home'
})