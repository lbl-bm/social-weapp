import React from 'react'
import { TagSelectView, useTagSelectViewModel } from '@/modules/tag-select'
import { withLayout } from '../layouts'

function TagSelectPage() {
  const vm = useTagSelectViewModel()
  return <TagSelectView {...vm} />
}

export default withLayout(TagSelectPage, {
  type: 'main',
  title: '兴趣标签',
  showBack: true,
})