import React, { useMemo, useRef } from 'react'
import { View, Text, Image } from '@tarojs/components'
import './index.scss'

type DrawerState = 'half' | 'full'

type Todo = { id: string; text: string; route?: string; cofit?: number }

type DrawerItem =
  | { type: 'poster'; image?: string; title?: string; authorAvatar?: string; authorName?: string }
  | { type: 'todolist'; title?: string; items?: Todo[]; authorAvatar?: string; authorName?: string }
  | { type: 'profile'; avatar?: string; nickname?: string; intro?: string }

type Props = {
  open: boolean
  state: DrawerState
  item?: DrawerItem | null
  reduceMotion?: boolean
  onStateChange: (next: DrawerState) => void
  onClose: () => void
}

export default function WaterfallDrawer({ open, state, item, reduceMotion = false, onStateChange, onClose }: Props) {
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

  const totalCofit = useMemo(() => {
    if (item?.type !== 'todolist') return 0
    return (item.items || []).reduce((sum, it) => sum + (it.cofit || 0), 0)
  }, [item])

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
        <View className="wd-content">
          {item?.type === 'poster' && (
            <>
              <View className="wd-cover">
                {item.image ? (
                  <Image className="wd-cover-img" src={item.image} mode="aspectFill" />
                ) : (
                  <View className="wd-cover-placeholder" />
                )}
              </View>
              {item.title && <Text className="wd-title">{item.title}</Text>}
              <View className="wd-author">
                {item.authorAvatar ? (
                  <View className="wd-author-avatar" style={{ backgroundImage: `url(${item.authorAvatar})` }} />
                ) : (
                  <View className="wd-author-avatar" />
                )}
                {item.authorName && <Text className="wd-author-name">{item.authorName}</Text>}
              </View>
            </>
          )}

          {item?.type === 'todolist' && (
            <>
              {item.title && <Text className="wd-title">{item.title}</Text>}
              <View className="wd-todos">
                {(item.items || []).map((it) => (
                  <View key={it.id} className="wd-todo-item">
                    <View className="wd-todo-main">
                      <Text className="wd-todo-text">{it.text}</Text>
                      {!!it.route && <Text className="wd-route">{it.route}</Text>}
                    </View>
                  </View>
                ))}
              </View>
              <View className="wd-author">
                <View className="wd-author-left">
                  {item.authorAvatar ? (
                    <View className="wd-author-avatar" style={{ backgroundImage: `url(${item.authorAvatar})` }} />
                  ) : (
                    <View className="wd-author-avatar" />
                  )}
                  {item.authorName && <Text className="wd-author-name">{item.authorName}</Text>}
                </View>
                <View className="wd-author-actions">
                  <Text className="wd-cofit-count">{totalCofit}</Text>
                </View>
              </View>
            </>
          )}

          {item?.type === 'profile' && (
            <>
              <View className="wd-profile">
                {item.avatar ? (
                  <View className="wd-profile-avatar" style={{ backgroundImage: `url(${item.avatar})` }} />
                ) : (
                  <View className="wd-profile-avatar" />
                )}
                {item.nickname && <Text className="wd-profile-name">{item.nickname}</Text>}
                {item.intro && <Text className="wd-profile-intro">{item.intro}</Text>}
              </View>
            </>
          )}
        </View>
      </View>
    </>
  )
}
