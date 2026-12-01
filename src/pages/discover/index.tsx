// Discover 页面
import React, { useEffect } from 'react'
import { View } from '@tarojs/components'
import { DiscoverView, useDiscoverViewModel } from '../../modules/discover'
import BaseLayout from '../layouts/BaseLayout'
import Taro, { usePullDownRefresh, useReachBottom } from '@tarojs/taro'
import { USE_MOCK } from '@/config/featureFlags'
import Journal from '@/modules/journal/Journal'
import TopFixedBar from '@/components/TopFixedBar'

export default function DiscoverPage() {
  return USE_MOCK ? <Journal /> : <RemoteDiscover />
}

function RemoteDiscover() {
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
    <BaseLayout>
      <TopFixedBar
        active="wall"
        onClick={(name) => {
          if (name === 'wall') return
          if (name === 'profile') {
            Taro.redirectTo({ url: '/pages/profile/index' })
            return
          }
          if (name === 'map') {
            Taro.redirectTo({ url: '/pages/wall-map/index' })
            return
          }
        }}
        onClickLeft={() => { Taro.navigateTo({ url: '/pages/notifications/index' }) }}
        onClickRight={() => { Taro.navigateTo({ url: '/pages/settings/index' }) }}
      />
      <View className="page-content">
        <DiscoverView {...vm} />
      </View>
    </BaseLayout>
  )
}
