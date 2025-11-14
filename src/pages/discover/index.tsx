// Discover 页面：直接使用 TabLayout 包裹，避免模板编译异常
import React, { useEffect } from 'react'
import { DiscoverView, useDiscoverViewModel } from '../../modules/discover'
import TabLayout from '../layouts/TabLayout'
import Taro, { usePullDownRefresh, useReachBottom } from '@tarojs/taro'

export default function DiscoverPage() {
  const vm = useDiscoverViewModel()

  // 页面级下拉刷新：触发 ViewModel 刷新，并滚动到顶部
  usePullDownRefresh(() => {
    Taro.pageScrollTo({ scrollTop: 0, duration: 200 })
    vm.handleRefresh()
  })

  // 页面级触底加载：触发 ViewModel 加载更多
  useReachBottom(() => {
    vm.handleLoadMore()
  })

  // 刷新结束后停止下拉刷新动画
  useEffect(() => {
    if (!vm.refreshing) {
      Taro.stopPullDownRefresh()
    }
  }, [vm.refreshing])
  return (
    <TabLayout activeTab="discover">
      <DiscoverView {...vm} />
    </TabLayout>
  )
}
