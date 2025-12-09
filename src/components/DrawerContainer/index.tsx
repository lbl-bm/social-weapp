/**
 * DrawerContainer - 通用抽屉容器组件
 * 只负责抽屉的打开/关闭、状态切换、手势交互
 */
import React, { useMemo, useRef } from 'react'
import { View } from '@tarojs/components'
import './index.scss'

export type DrawerState = 'half' | 'full'

type Props = {
  /** 是否打开抽屉 */
  open: boolean
  /** 抽屉状态：半屏或全屏 */
  state: DrawerState
  /** 是否减少动画（性能优化） */
  reduceMotion?: boolean
  /** 状态变化回调 */
  onStateChange: (next: DrawerState) => void
  /** 关闭回调 */
  onClose: () => void
  /** 抽屉内容（由外部传入） */
  children?: React.ReactNode
}

export default function DrawerContainer({ 
  open, 
  state, 
  reduceMotion = false, 
  onStateChange, 
  onClose, 
  children 
}: Props) {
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

  // 点击展开全屏
  const handleExpand = (e: any) => {
    e.stopPropagation() // 阻止事件冒泡
    onStateChange('full')
  }

  return (
    <>
      {open && (
        <View 
          className="drawer-mask" 
          style={{ opacity: maskOpacity }} 
          onClick={onClose} 
          catchMove // 阻止蒙层滚动穿透
        />
      )}
      <View
        className={`drawer-card ${open ? 'open' : ''} state-${state} ${reduceMotion ? 'reduce' : ''}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* 顶部把手区域 - 包含展开按钮 */}
        <View className="drawer-handle-area">
            <View className="drawer-handle" />
            {state === 'half' && (
                <View className="drawer-expand-btn" onClick={handleExpand}>
                    <View className="expand-icon" />
                </View>
            )}
        </View>
        
        <View className="drawer-content">{children}</View>
      </View>
    </>
  )
}
