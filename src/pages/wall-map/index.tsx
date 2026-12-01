import Wall from '@/modules/heartwall/Wall'
import { USE_MOCK } from '@/config/featureFlags'
import React from 'react'
import { View } from '@tarojs/components'
import { withLayout } from '../layouts'
import TopFixedBar from '@/components/TopFixedBar'
import Taro from '@tarojs/taro'
import { WallMapView } from '@/modules/wall-map'

function WallMapPage() {
  return (
    <>
      <TopFixedBar
        active="map"
        onClick={(name) => {
          if (name === 'map') return
          if (name === 'wall') {
            Taro.redirectTo({ url: '/pages/discover/index' })
            return
          }
          if (name === 'profile') {
            Taro.redirectTo({ url: '/pages/profile/index' })
            return
          }
        }}
        onClickLeft={() => { Taro.navigateTo({ url: '/pages/notifications/index' }) }}
        onClickRight={() => { Taro.navigateTo({ url: '/pages/settings/index' }) }}
      />
      <View className="page-content" style={{ padding: '0' }}>
        <WallMapView />
      </View>
    </>
  )
}

const RemotePage = withLayout(WallMapPage, { type: 'base' })

export default function Page() { return USE_MOCK ? <Wall page="map" /> : <RemotePage /> }
