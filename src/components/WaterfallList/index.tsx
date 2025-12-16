import React, { useEffect, useMemo, useState } from 'react'
import Taro from '@tarojs/taro'
import { View } from '@tarojs/components'
import './index.scss'
import PosterCard from './PosterCard'
import ProfileSummaryCard from './ProfileSummaryCard'
import TodoListCard from './TodoListCard'
import OperationCard from './OperationCard'

export type WaterfallItem =
  | { id: string; type: 'poster'; image?: string; title?: string; today?: boolean; authorAvatar?: string; authorName?: string; cofit?: number; onCofit?: (id: string) => void; onClick?: () => void }
  | { id: string; type: 'profile_summary'; avatar?: string; nickname?: string; intro?: string; today?: boolean }
  | { id: string; type: 'todolist'; title?: string; items?: { id: string; text: string; cofit?: number; route?: string }[]; today?: boolean; onCofit?: (id: string) => void; authorAvatar?: string; authorName?: string; onClick?: () => void }
  | { id: string; type: 'campaign'; title: string; description: string; banner?: string; tag?: string; ctaText?: string; heat?: number; reward?: string; onClick?: () => void }

type Props = {
  items: WaterfallItem[]
  columns?: number
  loadingMore?: boolean
  hasMore?: boolean
}

export default function WaterfallList({ items, columns = 2, loadingMore, hasMore }: Props) {
  const cols = Math.max(1, Math.min(4, columns))

  // 视口宽度与列宽估算
  const [viewportWidth, setViewportWidth] = useState(375)
  useEffect(() => {
    try {
      const info = Taro.getSystemInfoSync()
      setViewportWidth(info.windowWidth)
    } catch {}
  }, [])
  const columnWidth = useMemo(() => {
    const gutter = 12
    const padding = 24
    const usable = Math.max(0, viewportWidth - padding)
    return Math.floor(usable / cols) - gutter
  }, [viewportWidth, cols])

  // 预取图片尺寸以估算卡片高度
  const [imageRatios, setImageRatios] = useState<Record<string, number>>({})
  useEffect(() => {
    const urls = items.filter((it) => it.type === 'poster' && it.image).map((it) => (it as any).image as string)
    const unique = Array.from(new Set(urls))
    unique.forEach((url) => {
      if (imageRatios[url]) return
      Taro.getImageInfo({ src: url })
        .then((res: any) => {
          const ratio = res.height / res.width
          setImageRatios((prev) => ({ ...prev, [url]: ratio }))
        })
        .catch(() => undefined)
    })
  }, [items, imageRatios])

  const estimateItemHeight = (it: WaterfallItem): number => {
    const basePadding = 24 + 24 // 上下内边距与标题间距的预估
    if (it.type === 'poster') {
      const url = it.image || ''
      const ratio = (url && imageRatios[url]) || 0.75
      const imgH = Math.round(columnWidth * ratio)
      const titleH = it.title ? 32 : 0
      return imgH + titleH + 24
    }
    if (it.type === 'profile_summary') {
      const avatarH = 96
      const nameH = it.nickname ? 28 : 0
      const introLines = it.intro ? Math.min(3, Math.ceil(it.intro.length / 16)) : 0
      const introH = introLines * 24
      return avatarH + nameH + introH + 24
    }
    if (it.type === 'todolist') {
      const titleH = it.title ? 28 : 0
      const itemH = (it.items || []).reduce((sum, x) => sum + 28 + (x.route ? 18 : 0), 0)
      const authorH = 56
      return titleH + itemH + authorH
    }
    if (it.type === 'campaign') {
      const bannerH = columnWidth * 0.56
      const titleH = 32
      const descLines = Math.min(3, Math.ceil((it.description || '').length / 16))
      const descH = descLines * 20
      return bannerH + titleH + descH + 80
    }
    return basePadding
  }

  const distributed = useMemo(() => {
    const colsArr: WaterfallItem[][] = Array.from({ length: cols }, () => [])
    const heights = Array.from({ length: cols }, () => 0)
    items.forEach((it) => {
      let target = 0
      for (let i = 1; i < cols; i++) {
        if (heights[i] < heights[target]) target = i
      }
      colsArr[target].push(it)
      heights[target] += estimateItemHeight(it)
    })
    return colsArr
  }, [items, cols, imageRatios, columnWidth])

  return (
    <View className="wf-list">
      <View className="wf-columns">
        {distributed.map((col, colIdx) => (
          <View key={colIdx} className="wf-column">
            {col.map((it) => (
              <View key={it.id} className={`wf-card wf-${it.type}`} onClick={() => (it as any).onClick?.()}>
                {it.type === 'poster' && (
                  <PosterCard
                    id={(it as any).id}
                    image={(it as any).image}
                    title={(it as any).title}
                    height={Math.round(columnWidth * (((it as any).image && imageRatios[(it as any).image as string]) || 0.75))}
                    loading={!((it as any).image && imageRatios[(it as any).image as string])}
                    authorAvatar={(it as any).authorAvatar}
                    authorName={(it as any).authorName}
                    cofit={(it as any).cofit}
                    onCofit={(it as any).onCofit}
                  />
                )}
                {it.type === 'profile_summary' && (
                  <ProfileSummaryCard avatar={(it as any).avatar} nickname={(it as any).nickname} intro={(it as any).intro} />
                )}
                {it.type === 'todolist' && (
                  <TodoListCard title={(it as any).title} items={(it as any).items} onCofit={(it as any).onCofit} authorAvatar={(it as any).authorAvatar} authorName={(it as any).authorName} />
                )}
                {it.type === 'campaign' && (
                  <OperationCard
                    title={(it as any).title}
                    description={(it as any).description}
                    banner={(it as any).banner}
                    tag={(it as any).tag}
                    ctaText={(it as any).ctaText}
                    heat={(it as any).heat}
                    reward={(it as any).reward}
                  />
                )}
              </View>
            ))}
          </View>
        ))}
      </View>
      {loadingMore && <View className="wf-loading">加载更多...</View>}
      {!loadingMore && hasMore === false && items.length > 0 && (
        <View className="wf-no-more">没有更多了</View>
      )}
      {!items.length && <View className="wf-empty">暂无内容</View>}
    </View>
  )
}
