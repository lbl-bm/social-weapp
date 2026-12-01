import React, { useState } from 'react'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import { Button, Image, Input, Text, Textarea, View } from '@tarojs/components'
import { Avatar, Icon, PostBody, Segments } from './components'
import {
  allPosts,
  createMood,
  readFlags,
  readReplies,
  toggleFlag,
} from './storage'
import { seeded } from './posts'
import mapDrawing from '@/assets/wall/map.svg'
import './wall.scss'

type Page = 'wall' | 'map' | 'profile'
const paths = { wall: 'discover', map: 'wall-map', profile: 'profile' }
const titles = { wall: '心墙', map: '心墙地图', profile: '心迹图谱' }
const nav = [
  { page: 'map', icon: 'pin' },
  { page: 'wall', icon: 'grid' },
  { page: 'profile', icon: 'user' },
] as const
const pins = [
  [16, 31],
  [48, 19],
  [65, 51],
  [22, 67],
  [76, 26],
  [49, 72],
]
const open = (id: string) =>
  Taro.navigateTo({
    url: '/pages/journal-post/index?id=' + encodeURIComponent(id),
  })

export default function Wall({ page = 'wall' }: { page?: Page }) {
  const [posts, setPosts] = useState(allPosts)
  const [saved, setSaved] = useState(() => readFlags('saved'))
  const [liked, setLiked] = useState(() => readFlags('likes'))
  const [category, setCategory] = useState('全部')
  const [tab, setTab] = useState('收藏')
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState(false)
  const [composing, setComposing] = useState(false)
  const [draft, setDraft] = useState('')
  const [pin, setPin] = useState('')
  const refresh = () => {
    setPosts(allPosts())
    setSaved(readFlags('saved'))
    setLiked(readFlags('likes'))
  }
  useDidShow(refresh)
  usePullDownRefresh(() => {
    refresh()
    Taro.stopPullDownRefresh()
  })
  const filter = query.trim().toLowerCase()
  const filtered = posts.filter(
    (p) =>
      (page !== 'profile' ||
        (tab === '收藏' ? saved.includes(p.id) : p.author === '我')) &&
      (page !== 'map' ||
        (pin ? p.id === pin : seeded.some((s) => s.id === p.id))) &&
      (page !== 'wall' || category === '全部' || category === p.kind) &&
      [p.title, p.body, p.author, p.kind, ...(p.tasks || [])].some((text) =>
        text.toLowerCase().includes(filter)
      )
  )
  function toggle(name: 'saved' | 'likes', id: string) {
    try {
      const next = toggleFlag(name, id)
      if (name === 'saved') setSaved(next)
      else setLiked(next)
    } catch {
      Taro.showToast({ title: '操作未保存，请重试', icon: 'none' })
    }
  }
  function publish() {
    if (!draft.trim()) return
    try {
      createMood(draft.trim())
      refresh()
      setCategory('全部')
      setQuery('')
      setDraft('')
      setComposing(false)
      setTab('发布')
      Taro.pageScrollTo({ scrollTop: 0, duration: 0 })
    } catch {
      Taro.showToast({ title: '发布失败，请重试', icon: 'none' })
    }
  }
  return (
    <View className="hw">
      <View className="hw-head">
        <View className="hw-brand">
          <Icon name="brand" />
          <Text>心墙</Text>
        </View>
        <View className="hw-toolbox">
          <Button
            className={'hw-icon-btn' + (search ? ' active' : '')}
            aria-label="搜索"
            onClick={() => {
              setSearch(!search)
              setQuery('')
            }}
          >
            <Icon name="search" />
          </Button>
          {page !== 'map' && (
            <Button className="hw-primary" onClick={() => setComposing(true)}>
              <Icon name="plus" />
              发布
            </Button>
          )}
        </View>
      </View>
      {search && (
        <View className="hw-search">
          <Icon name="search" />
          <Input
            className="hw-input"
            focus
            placeholder="搜索内容或作者"
            value={query}
            onInput={(e) => setQuery(e.detail.value)}
          />
          <Button
            className="hw-icon-btn"
            aria-label="关闭搜索"
            onClick={() => {
              setSearch(false)
              setQuery('')
            }}
          >
            <Icon name="close" />
          </Button>
        </View>
      )}
      <View className="hw-heading">
        <Text className="hw-title">
          {page === 'wall' ? '此刻' : titles[page]}
        </Text>
        <Text className="hw-count">
          {page === 'wall'
            ? '最新动态'
            : page === 'map'
            ? '附近动态'
            : '本地访客'}
        </Text>
      </View>
      {page === 'wall' && (
        <Segments
          value={category}
          options={['全部', '墙纸', '待办', '心情']}
          onChange={setCategory}
        />
      )}
      {page === 'profile' && (
        <Segments value={tab} options={['收藏', '发布']} onChange={setTab} />
      )}
      {page === 'map' && (
        <View className="hw-map">
          <Image
            className="hw-map-drawing"
            src={mapDrawing}
            mode="scaleToFill"
          />
          {seeded.map((p, i) => (
            <Button
              key={p.id}
              className={'hw-pin' + (pin === p.id ? ' active' : '')}
              style={{ left: pins[i][0] + '%', top: pins[i][1] + '%' }}
              aria-label={p.author + '的动态'}
              onClick={() => setPin(pin === p.id ? '' : p.id)}
            >
              {p.author}
            </Button>
          ))}
          {pin && (
            <Button className="hw-map-reset" onClick={() => setPin('')}>
              查看全部
            </Button>
          )}
        </View>
      )}
      <View className="hw-feed">
        {filtered.map((post) => (
          <View className="hw-post" key={post.id}>
            <Button className="hw-open-post" onClick={() => open(post.id)}>
              <View className="hw-meta">
                <Avatar name={post.author} />
                <Text className="hw-author">{post.author}</Text>
                <Text className="hw-time">{post.time}</Text>
                <Text className="hw-kind">{post.kind}</Text>
              </View>
              <PostBody post={post} />
            </Button>
            <View className="hw-actions">
              <Button
                className={
                  'hw-action' + (liked.includes(post.id) ? ' active' : '')
                }
                aria-label="合拍"
                aria-pressed={liked.includes(post.id)}
                onClick={() => toggle('likes', post.id)}
              >
                <Icon name="heart" />
                <Text>{post.likes + Number(liked.includes(post.id))}</Text>
              </Button>
              <Button
                className="hw-action"
                aria-label="查看评论"
                onClick={() => open(post.id)}
              >
                <Icon name="chat" />
                <Text>{post.replies.length + readReplies(post.id).length}</Text>
              </Button>
              <Button
                className={
                  'hw-action hw-save' +
                  (saved.includes(post.id) ? ' active' : '')
                }
                aria-label={saved.includes(post.id) ? '取消收藏' : '收藏帖子'}
                aria-pressed={saved.includes(post.id)}
                onClick={() => toggle('saved', post.id)}
              >
                <Icon name="save" />
                <Text>{saved.includes(post.id) ? '已收藏' : '收藏'}</Text>
              </Button>
            </View>
          </View>
        ))}
        {filtered.length === 0 && (
          <View className="hw-empty">
            <Text>
              {query
                ? '没有找到相关动态'
                : tab === '收藏'
                ? '还没有收藏'
                : '还没有发布动态'}
            </Text>
            <Text className="hw-muted">
              {query
                ? '可以换一个关键词。'
                : tab === '收藏'
                ? '在心墙点按帖子下方的收藏。'
                : '点按发布，写下此刻的心情。'}
            </Text>
          </View>
        )}
      </View>
      <View className="hw-bottom">
        {nav.map((item) => (
          <Button
            key={item.page}
            className={'hw-bottom-item' + (page === item.page ? ' active' : '')}
            onClick={() => {
              if (page !== item.page)
                Taro.redirectTo({
                  url: '/pages/' + paths[item.page] + '/index',
                })
            }}
          >
            <Icon name={item.icon} />
            <Text>{titles[item.page]}</Text>
          </Button>
        ))}
      </View>
      {composing && (
        <View className="hw-overlay" onClick={() => setComposing(false)}>
          <View className="hw-sheet" onClick={(e) => e.stopPropagation()}>
            <View className="hw-row">
              <Text className="hw-subtitle">发布心情</Text>
              <Button
                className="hw-icon-btn"
                aria-label="关闭"
                onClick={() => setComposing(false)}
              >
                <Icon name="close" />
              </Button>
            </View>
            <Textarea
              className="hw-textarea"
              focus
              maxlength={240}
              placeholder="此刻在想什么？"
              value={draft}
              onInput={(e) => setDraft(e.detail.value)}
            />
            <View className="hw-row">
              <Text className="hw-muted">仅保存到此设备</Text>
              <Button
                className="hw-primary"
                disabled={!draft.trim()}
                onClick={publish}
              >
                发布心情
              </Button>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}
