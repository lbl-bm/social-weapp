import Wall from '@/modules/heartwall/Wall'
import { USE_MOCK } from '@/config/featureFlags'
// Profile 页面：页面装配 ViewModel 与 View，并使用统一布局包装
import React from 'react'
import { View } from '@tarojs/components'
import { ProfileView, useProfileViewModel } from '../../modules/profile'
import { withLayout } from '../layouts'
import Taro from '@tarojs/taro'
import TopFixedBar from '@/components/TopFixedBar'

function ProfilePage() {
  const vm = useProfileViewModel()
  return (
    <>
      <TopFixedBar
        active="profile"
        onClick={(name) => {
          if (name === 'profile') return
          if (name === 'wall') {
            Taro.redirectTo({ url: '/pages/discover/index' })
            return
          }
          if (name === 'map') {
            Taro.redirectTo({ url: '/pages/wall-map/index' })
            return
          }
        }}
        onClickLeft={() => vm.handleMessage()}
        onClickRight={() => vm.handleSettings()}
      />
      <View className="page-content">
        <ProfileView {...vm} />
      </View>
    </>
  )
}

const RemotePage = withLayout(ProfilePage)

export default function Page() { return USE_MOCK ? <Wall page="profile" /> : <RemotePage /> }
