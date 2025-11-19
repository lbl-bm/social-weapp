import React from 'react'
import { View, Text } from '@tarojs/components'
import { withLayout } from '../layouts'
import TopFixedBar from '@/components/TopFixedBar'
import Taro from '@tarojs/taro'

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
      />
      <View className="page-content" style={{ padding: '24px' }}>
        <Text>地图模块占位</Text>
      </View>
    </>
  )
}

export default withLayout(WallMapPage, { type: 'base' })