import React, { useState } from 'react'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import { Button, Image, Input, Text, View } from '@tarojs/components'
import cover from '@/assets/journal/lane-cover.jpg'
import { entries, JournalEntry } from './entries'
import { readSaved } from './storage'
import './journal.scss'

const categories = ['全部', '摄影', '散步', '手记'] as const
const openPost = (entry: JournalEntry) => Taro.navigateTo({ url: '/pages/journal-post/index?id=' + entry.id })

export default function Journal() {
  const [collection, setCollection] = useState(false)
  const [category, setCategory] = useState<string>('全部')
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>(readSaved)
  useDidShow(() => setSaved(readSaved()))
  usePullDownRefresh(() => {
    setSaved(readSaved())
    Taro.stopPullDownRefresh()
  })

  function changeCollection(value: boolean) {
    setCollection(value)
    setCategory('全部')
    setQuery('')
    setSearching(false)
  }

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = entries.filter((entry) =>
    (!collection || saved.includes(entry.id)) &&
    (category === '全部' || entry.category === category) &&
    [entry.title, entry.author, entry.place, entry.category, ...entry.body].some((part) => part.toLowerCase().includes(normalizedQuery))
  )
  const featured = !collection && category === '全部' && !normalizedQuery ? filtered[0] : undefined
  const remaining = featured ? filtered.slice(1) : filtered

  return (
    <View className="j-page">
      <View className="j-top">
        <View className="j-wordmark"><View className="j-mark" /><Text>心墙</Text></View>
        <View className="j-tools">
          <Button className={'j-nav' + (!collection ? ' j-current' : '')} onClick={() => changeCollection(false)}>发现</Button>
          <Button className={'j-nav' + (collection ? ' j-current' : '')} onClick={() => changeCollection(true)}>收藏</Button>
          <Button className="j-icon-button" aria-label={searching ? '关闭搜索' : '搜索手记'} onClick={() => { setSearching(!searching); setQuery('') }}><View className="j-glass" /></Button>
        </View>
      </View>
      {searching && <View className="j-search"><Input className="j-input" focus value={query} placeholder="搜索地点、作者或文字" onInput={(e) => setQuery(e.detail.value)} /><Button className="j-nav" onClick={() => { setSearching(false); setQuery('') }}>取消</Button></View>}
      <View className="j-heading">
        <Text className="j-kicker">{collection ? 'PERSONAL ARCHIVE' : 'NEIGHBORHOOD JOURNAL'}</Text>
        <View className="j-title-line"><Text className="j-title">{collection ? '我的收藏' : '街区手记'}</Text><Text className="j-edition">{collection ? String(saved.length).padStart(2, '0') + ' 篇' : 'VOL. 01'}</Text></View>
      </View>
      {featured && (
        <Button className="j-feature" onClick={() => openPost(featured)}>
          <View className="j-hero-frame"><Image className="j-hero" src={cover} mode="aspectFill" aria-label={featured.alt} /><Text className="j-photo-label">本期封面</Text></View>
          <View className="j-feature-caption"><View className="j-feature-text"><Text className="j-meta">{featured.place}　/　{featured.time}</Text><Text className="j-feature-title">{featured.title}</Text></View><View className="j-arrow" aria-hidden>↗</View></View>
        </Button>
      )}
      <View className="j-filters">
        {categories.map((item) => <Button key={item} className={'j-filter' + (category === item ? ' j-selected' : '')} onClick={() => setCategory(item)}>{item}</Button>)}
      </View>
      <View className="j-grid">
        {remaining.map((entry) => <Button key={entry.id} className="j-tile" onClick={() => openPost(entry)}>
          <Image className="j-thumb" src={entry.image} mode="aspectFill" aria-label={entry.alt} />
          <Text className="j-tile-meta">{entry.category}　/　{entry.author}</Text><Text className="j-tile-title">{entry.title}</Text>
        </Button>)}
      </View>
      {filtered.length === 0 && <View className="j-empty"><Text>{collection && !saved.length ? '还没有收藏的手记' : '没有找到相关手记'}</Text><Text className="j-hint">{collection && !saved.length ? '打开喜欢的手记，点按「收藏」。' : '可以换一个关键词或分类。'}</Text><Button className="j-inline" onClick={() => changeCollection(false)}>回到发现 ↗</Button></View>}
      <View className="j-foot"><Text>心墙编辑部 · 第一期</Text><Button className="j-foot-link" onClick={() => Taro.navigateTo({ url: '/pages/wall-map/index' })}>街区地图 ↗</Button></View>
    </View>
  )
}
