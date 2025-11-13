import React from 'react'
import { ProfileEditView, useProfileEditViewModel } from '@/modules/profile-edit'
import { withLayout } from '../layouts'

function ProfileEditPage() {
  const vm = useProfileEditViewModel()
  return <ProfileEditView {...vm} />
}

export default withLayout(ProfileEditPage, {
  type: 'main',
  title: '编辑资料',
  showBack: true,
})
