import React from 'react'
import DrawerContainer, { type DrawerState } from './DrawerContainer'
import PosterDetailCard from './PosterDetailCard'
import TodolistDetailCard from './TodolistDetailCard'
import ProfileDetailCard from './ProfileDetailCard'
import CampaignDetailCard from './CampaignDetailCard'
import './index.scss'

type Todo = { id: string; text: string; route?: string; cofit?: number }

export type DrawerItem =
  | { type: 'poster'; image?: string; title?: string; authorAvatar?: string; authorName?: string }
  | { type: 'todolist'; title?: string; items?: Todo[]; authorAvatar?: string; authorName?: string }
  | { type: 'profile'; avatar?: string; nickname?: string; intro?: string; city?: string; tags?: { id: string; weight: number }[]; interests?: string[] }
  | { type: 'campaign'; title?: string; description?: string; banner?: string; body?: string[]; tips?: string[]; timeline?: { title: string; desc: string }[]; ctaText?: string }

type Props = {
  open: boolean
  state: DrawerState
  item?: DrawerItem | null
  reduceMotion?: boolean
  onStateChange: (next: DrawerState) => void
  onClose: () => void
}

export default function WaterfallDrawer({ open, state, item, reduceMotion = false, onStateChange, onClose }: Props) {
  return (
    <DrawerContainer open={open} state={state} reduceMotion={reduceMotion} onStateChange={onStateChange} onClose={onClose}>
      {item?.type === 'poster' && (
        <PosterDetailCard image={item.image} title={item.title} authorAvatar={item.authorAvatar} authorName={item.authorName} />
      )}
      {item?.type === 'todolist' && (
        <TodolistDetailCard title={item.title} items={item.items} authorAvatar={item.authorAvatar} authorName={item.authorName} />
      )}
      {item?.type === 'profile' && (
        <ProfileDetailCard avatar={item.avatar} nickname={item.nickname} intro={item.intro} city={item.city} tags={item.tags} interests={item.interests} />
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
