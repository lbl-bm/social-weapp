// Profile 页面：页面装配 ViewModel 与 View，并使用统一布局包装
import React from 'react'
import { ProfileView, useProfileViewModel } from '../../modules/profile'
import { withLayout } from '../layouts'

function ProfilePage() {
  const vm = useProfileViewModel()
  return <ProfileView {...vm} />
}

export default withLayout(ProfilePage, {
  type: 'tab',
  activeTab: 'profile'
})
