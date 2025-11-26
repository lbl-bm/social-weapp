import React, { useEffect, useMemo, useRef, useState } from 'react'
import { View, Text, Image } from '@tarojs/components'
import './index.scss'

type DrawerState = 'half' | 'full'

type DrawerData = {
  id: string
  title: string
  subtitle: string
  posterCount: number
  participantCount: number
  cover?: string
  avatar?: string
  nickname?: string
  timeText?: string
  locationText?: string
  description?: string
}

type Props = {
  open: boolean
  state: DrawerState
  data?: DrawerData
  reduceMotion?: boolean
  onStateChange: (next: DrawerState) => void
  onClose: () => void
}

export default function DrawerCard({ open, state, data, reduceMotion = false, onStateChange, onClose }: Props) {
  const startYRef = useRef<number | null>(null)
  const [renderCard, setRenderCard] = useState(false)
  const [animOpen, setAnimOpen] = useState(false)

  const nextStateUp = (s: DrawerState): DrawerState => (s === 'half' ? 'full' : 'full')
  const nextStateDown = (s: DrawerState): DrawerState => (s === 'full' ? 'half' : 'half')

  const maskOpacity = useMemo(() => {
    if (!animOpen) return 0
    return state === 'full' ? 0.4 : 0.3
  }, [animOpen, state])

  useEffect(() => {
    if (open) {
      setRenderCard(true)
      const id = requestAnimationFrame(() => setAnimOpen(true))
      return () => cancelAnimationFrame(id)
    } else {
      setAnimOpen(false)
      const timeout = setTimeout(() => setRenderCard(false), reduceMotion ? 200 : 400)
      return () => clearTimeout(timeout)
    }
  }, [open, reduceMotion])

  const onTouchStart = (e: any) => {
    startYRef.current = e.touches?.[0]?.clientY ?? null
  }

  const onTouchEnd = (e: any) => {
    const startY = startYRef.current
    const endY = e.changedTouches?.[0]?.clientY ?? null
    startYRef.current = null
    if (startY == null || endY == null) return
    const delta = endY - startY
    const threshold = 64
    if (delta <= -threshold) {
      onStateChange(nextStateUp(state))
      return
    }
    if (delta >= threshold) {
      onStateChange(nextStateDown(state))
      return
    }
  }

  return (
    <>
      {renderCard && (
        <View className="drawer-mask" style={{ opacity: maskOpacity }} onClick={onClose} onTouchStart={onClose} />
      )}
      <View
        className={`drawer-card ${animOpen ? 'open' : ''} state-${state} ${reduceMotion ? 'reduce' : ''}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <View className="drawer-handle" />
        <View className="drawer-content">
          <View className="drawer-cover">
            {data?.cover ? (
              <Image className="cover-img" src={data.cover} mode="aspectFill" />
            ) : (
              <View className="cover-placeholder" />
            )}
          </View>
          <View className="drawer-meta">
            <Text className="drawer-title">{data?.title || '地图详情'}</Text>
            <Text className="drawer-sub">{data?.subtitle || ''}</Text>
          </View>
          <View className="drawer-profile">
            {data?.avatar ? (
              <View className="profile-avatar" style={{ backgroundImage: `url(${data.avatar})` }} />
            ) : (
              <View className="profile-avatar" />
            )}
            {data?.nickname && <Text className="profile-name">{data.nickname}</Text>}
          </View>
          {(data?.timeText || data?.locationText) && (
            <View className="drawer-info">
              {data?.timeText && (
                <View className="info-item">
                  <Text className="info-label">时间</Text>
                  <Text className="info-value">{data.timeText}</Text>
                </View>
              )}
              {data?.locationText && (
                <View className="info-item">
                  <Text className="info-label">地点</Text>
                  <Text className="info-value">{data.locationText}</Text>
                </View>
              )}
            </View>
          )}
          {data?.description && (
            <View className="drawer-desc">
              <Text className="desc-text">{data.description}</Text>
            </View>
          )}
          <View className="drawer-stats">
            <View className="stat">
              <Text className="stat-val">{data?.posterCount ?? 0}</Text>
              <Text className="stat-label">墙纸数</Text>
            </View>
            <View className="stat">
              <Text className="stat-val">{data?.participantCount ?? 0}</Text>
              <Text className="stat-label">参与人数</Text>
            </View>
          </View>
          <View className="drawer-actions">
            <View className="action-btn">贴墙纸</View>
            <View className="action-btn">查看详情</View>
            <View className="action-btn">更多</View>
          </View>
        </View>
      </View>
    </>
  )
}
