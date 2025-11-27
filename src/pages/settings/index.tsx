import React from 'react'
import { withLayout } from '../layouts'
import { SettingsView, useSettingsViewModel } from '@/modules/settings'

function SettingsPage() {
  const vm = useSettingsViewModel()
  return <SettingsView {...vm} />
}

export default withLayout(SettingsPage)
