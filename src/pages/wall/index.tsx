// Wall 页面（MVVM 装配）
import React from 'react'
import WallView from '../../modules/wall/layers/WallView'
import { withLayout } from '../layouts'

function WallPage() {
  return <WallView />
}

// 使用TabLayout布局包装心愿墙页面
export default withLayout(WallPage, {
  type: 'tab',
  activeTab: 'wall'
})