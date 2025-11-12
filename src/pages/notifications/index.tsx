// Notifications 页面：页面装配 ViewModel 与 View，并使用统一布局包装
import React from 'react'
import { NotificationsView, useNotificationsViewModel } from '../../modules/notifications'
import { withLayout } from '../layouts'

function NotificationsPage() {
  const vm = useNotificationsViewModel()
  return <NotificationsView {...vm} />
}

export default withLayout(NotificationsPage, {
  type: 'tab',
  // TabLayout 当前仅支持 'home' | 'wall'，此处不传 activeTab，保持布局一致
})