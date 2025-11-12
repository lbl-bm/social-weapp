// Activities 页面：页面装配 ViewModel 与 View，并使用统一布局包装
import React from 'react'
import { ActivitiesView, useActivitiesViewModel } from '../../modules/activities'
import { withLayout } from '../layouts'

function ActivitiesPage() {
  const vm = useActivitiesViewModel()
  return <ActivitiesView {...vm} />
}

export default withLayout(ActivitiesPage, {
  type: 'tab',
  // TabLayout 当前仅支持 'home' | 'wall'，此处不传 activeTab，保持布局一致
})