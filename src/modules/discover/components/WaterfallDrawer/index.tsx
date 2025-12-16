/**
 * WaterfallDrawer - 发现页专用抽屉组件
 * 负责渲染各种类型的详情卡片
 */
import React from 'react'
import DrawerContainer, { type DrawerState } from '@/components/DrawerContainer'
import PosterDetailCard from './components/PosterDetailCard'
import TodolistDetailCard from './components/TodolistDetailCard'
import ProfileDetailCard from './components/ProfileDetailCard'
import CampaignDetailCard from './components/CampaignDetailCard'
import type { DrawerItem } from './types'

type Props = {
  open: boolean
  state: DrawerState
  item?: DrawerItem | null
  reduceMotion?: boolean
  onStateChange: (next: DrawerState) => void
  onClose: () => void
}

export default function WaterfallDrawer({ 
  open, 
  state, 
  item, 
  reduceMotion = false, 
  onStateChange, 
  onClose 
}: Props) {
  return (
    <DrawerContainer 
      open={open} 
      state={state} 
      reduceMotion={reduceMotion} 
      onStateChange={onStateChange} 
      onClose={onClose}
    >
      {item?.type === 'poster' && (
        <PosterDetailCard 
          id={item.id}
          image={item.image} 
          title={item.title} 
          authorAvatar={item.authorAvatar} 
          authorName={item.authorName} 
        />
      )}
      {item?.type === 'todolist' && (
        <TodolistDetailCard 
          id={item.id}
          title={item.title} 
          items={item.items} 
          authorAvatar={item.authorAvatar} 
          authorName={item.authorName} 
        />
      )}
      {item?.type === 'profile' && (
        <ProfileDetailCard 
          avatar={item.avatar} 
          nickname={item.nickname} 
          intro={item.intro} 
          city={item.city} 
          tags={item.tags} 
          interests={item.interests} 
        />
      )}
      {item?.type === 'campaign' && (
        <CampaignDetailCard
          title={item.title}
          description={item.description}
          banner={item.banner}
          body={item.body}
          tips={item.tips}
          timeline={item.timeline}
          ctaText={item.ctaText}
        />
      )}
    </DrawerContainer>
  )
}

// 导出类型
export type { DrawerItem, Todo } from './types'
export type { DrawerState } from '@/components/DrawerContainer'
