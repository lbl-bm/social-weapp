import React, { useMemo, useRef } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

export type TopbarKey = 'map' | 'wall' | 'profile'

type Item = { name: TopbarKey; label: string }

type Props = {
  active: TopbarKey
  items?: Item[]
  onClick?: (name: TopbarKey) => void
  onClickLeft?: () => void
  onClickRight?: () => void
}

const DEFAULT_ITEMS: Item[] = [
  { name: 'map', label: '心墙地图' },
  { name: 'wall', label: '心墙' },
  { name: 'profile', label: '心迹图谱' },
]

export default function TopFixedBar({ active, items = DEFAULT_ITEMS, onClick, onClickLeft, onClickRight }: Props) {
  const disabledRef = useRef(false)

  const data = useMemo(() => items, [items])

  const handleTap = (name: TopbarKey) => {
    if (name === active) return
    if (disabledRef.current) return
    disabledRef.current = true

    try {
      Taro.pageScrollTo({ scrollTop: 0, duration: 0 })
    } catch {}

    onClick?.(name)

    setTimeout(() => {
      disabledRef.current = false
    }, 600)
  }

  return (
    <View className="top-fixed-bar">
      <View className="top-fixed-bar__action left" onClick={() => onClickLeft?.()}>
        <Image className="action-icon" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><path fill='%23333' d='M12 2a7 7 0 0 0-7 7c0 3.31 2.69 6 6 6v2a1 1 0 0 0 1.6.8l3.4-2.55A7 7 0 0 0 12 2Z'/></svg>" />
      </View>
      {data.map((item) => (
        <View
          key={item.name}
          className={`top-fixed-bar__item ${active === item.name ? 'active' : ''}`}
          onClick={() => handleTap(item.name)}
          hoverClass="top-fixed-bar__item--hover"
          hoverStayTime={80}
        >
          <Text className="top-fixed-bar__label">{item.label}</Text>
        </View>
      ))}
      <View className="top-fixed-bar__action right" onClick={() => onClickRight?.()}>
        <Image className="action-icon" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><path fill='%23333' d='M12 2a2 2 0 0 1 2 2v1.26a7.02 7.02 0 0 1 2.26 1.31l1.12-.65a2 2 0 1 1 2 3.46l-1.12.65c.25.74.39 1.53.41 2.32h1.26a2 2 0 1 1 0 4h-1.26a7.02 7.02 0 0 1-.41 2.32l1.12.65a2 2 0 1 1-2 3.46l-1.12-.65a7.02 7.02 0 0 1-2.26 1.31V20a2 2 0 1 1-4 0v-1.26a7.02 7.02 0 0 1-2.26-1.31l-1.12.65a2 2 0 1 1-2-3.46l1.12-.65A7.02 7.02 0 0 1 6.74 14H5.48a2 2 0 1 1 0-4h1.26c.02-.79.16-1.58.41-2.32l-1.12-.65a2 2 0 1 1 2-3.46l1.12.65A7.02 7.02 0 0 1 10 5.26V4a2 2 0 0 1 2-2Zm0 6a4 4 0 1 0 0 8a4 4 0 0 0 0-8Z'/></svg>" />
      </View>
    </View>
  )
}