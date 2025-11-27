import React, { useMemo, useRef } from 'react'
import { View, Text } from '@tarojs/components'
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
      <View className="top-fixed-bar__action left" onClick={() => {
        if (onClickLeft) { onClickLeft(); return }
        try { Taro.navigateTo({ url: '/pages/notifications/index' }) } catch {}
      }}>
        <View className="action-icon icon-message" />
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
      <View className="top-fixed-bar__action right" onClick={() => {
        if (onClickRight) { onClickRight(); return }
        try { Taro.navigateTo({ url: '/pages/settings/index' }) } catch {}
      }}>
        <View className="action-icon icon-settings" />
      </View>
    </View>
  )
}
