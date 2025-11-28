import React, { useMemo, useRef } from 'react'
import { View } from '@tarojs/components'
import './index.scss'

export type DrawerState = 'half' | 'full'

type Props = {
  open: boolean
  state: DrawerState
  reduceMotion?: boolean
  onStateChange: (next: DrawerState) => void
  onClose: () => void
  children?: React.ReactNode
}

export default function DrawerContainer({ open, state, reduceMotion = false, onStateChange, onClose, children }: Props) {
  const startYRef = useRef<number | null>(null)

  const nextStateUp = (s: DrawerState): DrawerState => (s === 'half' ? 'full' : 'full')
  const nextStateDown = (s: DrawerState): DrawerState => (s === 'full' ? 'half' : 'half')

  const maskOpacity = useMemo(() => {
    if (!open) return 0
    return state === 'full' ? 0.4 : 0.3
  }, [open, state])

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
      {open && (
        <View className="wd-mask" style={{ opacity: maskOpacity }} onClick={onClose} onTouchStart={onClose} />
      )}
      <View
        className={`wd-card ${open ? 'open' : ''} state-${state} ${reduceMotion ? 'reduce' : ''}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <View className="wd-handle" />
        <View className="wd-content">{children}</View>
      </View>
    </>
  )
}

