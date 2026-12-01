import React, { useState } from 'react'
import Taro, { useRouter } from '@tarojs/taro'
import { Button, Image, Text, Textarea, View } from '@tarojs/components'
import { entries } from '@/modules/journal/entries'
import { addReply, readReplies, readSaved, toggleSaved } from '@/modules/journal/storage'
import '@/modules/journal/journal.scss'

export default function JournalPost() {
  const id = useRouter().params.id || ''
  const entry = entries.find((item) => item.id === id)
  const [saved, setSaved] = useState(() => readSaved().includes(id))
  const [replies, setReplies] = useState(() => readReplies(id))
  const [draft, setDraft] = useState('')
  if (!entry) return <View className="j-page j-empty"><Text>找不到这篇手记</Text><Button className="j-inline" onClick={() => Taro.reLaunch({ url: '/pages/discover/index' })}>返回发现</Button></View>

  function save() {
    try { setSaved(toggleSaved(id).includes(id)) }
    catch { Taro.showToast({ title: '无法保存，请重试', icon: 'none' }) }
  }
  function submit() {
    const text = draft.trim()
    if (!text) return
    try { setReplies(addReply(id, text)); setDraft('') }
    catch { Taro.showToast({ title: '留言未保存，请重试', icon: 'none' }) }
  }

  return <View className="j-page j-article">
    <View className="j-top"><Button className="j-back" onClick={() => {
      if (Taro.getCurrentPages().length > 1) Taro.navigateBack()
      else Taro.reLaunch({ url: '/pages/discover/index' })
    }}>←　发现</Button><Text className="j-kicker">FIELD NOTES</Text></View>
    <View className="j-story-head"><Text className="j-kicker">{entry.category}　/　{entry.place}</Text><Text className="j-story-title">{entry.title}</Text>
      <View className="j-byline"><Text>{entry.author}　·　{entry.time}</Text><Button className={'j-bookmark' + (saved ? ' on' : '')} onClick={save}>{saved ? '已收藏' : '收藏'}</Button></View>
    </View>
    <Image className="j-detail-photo" src={entry.image} mode="aspectFill" aria-label={entry.alt} />
    <View className="j-story-body">{entry.body.map((part) => <Text key={part}>{part}</Text>)}</View>
    <View className="j-discussion"><Text className="j-section-title">街坊留言 <Text className="j-meta">{replies.length + 1}</Text></Text>
      <View className="j-reply"><Text className="j-meta">方糖</Text><Text>{entry.conversation}</Text></View>
      {replies.map((reply) => <View key={reply.id} className="j-reply"><Text className="j-meta">我</Text><Text>{reply.text}</Text></View>)}
      <Textarea className="j-comment-input" maxlength={240} value={draft} onInput={(e) => setDraft(e.detail.value)} placeholder="写下你的街区见闻…" />
      <View className="j-submit-row"><Text className="j-hint">留言仅保存在此设备</Text><Button className="j-submit" disabled={!draft.trim()} onClick={submit}>留言</Button></View>
    </View>
  </View>
}
