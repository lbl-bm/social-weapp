// Activities 页面：直接使用 TabLayout 包裹，避免模板编译异常
import React, { useEffect } from 'react'
import { ActivitiesView, useActivitiesViewModel } from '../../modules/activities'
import TabLayout from '../layouts/TabLayout'
import Taro, { usePullDownRefresh } from '@tarojs/taro'

export default function ActivitiesPage() {
  const vm = useActivitiesViewModel()

  // 页面级下拉刷新
  usePullDownRefresh(() => {
    Taro.pageScrollTo({ scrollTop: 0, duration: 200 })
    vm.handleRefresh()
  })

  // 刷新结束后停止下拉刷新动画
  useEffect(() => {
    if (!vm.refreshing) {
      Taro.stopPullDownRefresh()
    }
  }, [vm.refreshing])

  return (
    <TabLayout activeTab="activities">
      <ActivitiesView {...vm} />
    </TabLayout>
  )
}
