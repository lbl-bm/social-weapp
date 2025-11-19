// Activities 页面
import React, { useEffect } from 'react'
import { ActivitiesView, useActivitiesViewModel } from '../../modules/activities'
import BaseLayout from '../layouts/BaseLayout'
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
    <BaseLayout>
      <ActivitiesView {...vm} />
    </BaseLayout>
  )
}
