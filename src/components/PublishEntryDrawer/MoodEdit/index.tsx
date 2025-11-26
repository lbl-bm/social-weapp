import React from 'react'
import { View, Text, Picker, Switch } from '@tarojs/components'
import Input from '@/components/common/Form/Input'
import Textarea from '@/components/common/Form/Textarea'
import './index.scss'

type Location = { latitude: number; longitude: number } | null

type Props = {
  title: string
  text: string
  useLocation: boolean
  location?: Location
  durationRange: string[]
  durationIdx: number
  scope: 'activity' | 'topic' | 'profile'
  onTitleChange: (v: string) => void
  onTextChange: (v: string) => void
  onToggleLocation: (on: boolean) => void
  onChangeDuration: (idx: number) => void
  onSelectScope: (s: 'activity' | 'topic' | 'profile') => void
  onBack: () => void
  onSubmit: () => void
}

export default function MoodEdit({
  title,
  text,
  useLocation,
  location,
  durationRange,
  durationIdx,
  scope,
  onTitleChange,
  onTextChange,
  onToggleLocation,
  onChangeDuration,
  onSelectScope,
  onBack,
  onSubmit,
}: Props) {
  return (
    <View className="ped-mood">
      <Text className="ped-title">心情动态</Text>

      <Input
        className="title"
        value={title}
        placeholder="输入标题（可选）"
        placeholderStyle="color:#cccccc"
        onInput={onTitleChange}
      />

      <Textarea
        value={text}
        placeholder="输入文字内容"
        placeholderStyle="color:#cccccc"
        onInput={onTextChange}
      />

      <View className="ped-section">
        <View className="ped-chips">
          {[
            { key: 'activity', label: '活动墙' },
            { key: 'topic', label: '话题墙' },
            { key: 'profile', label: '个人空间' },
          ].map((c) => (
            <View
              key={c.key}
              className={scope === (c.key as any) ? 'ped-chip active' : 'ped-chip'}
              onClick={(e) => { (e as any).stopPropagation?.(); onSelectScope(c.key as any) }}
            >
              <Text>{c.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="ped-section">
        <View className="ped-row">
          <Switch
            checked={useLocation}
            onChange={(e) => {
              (e as any).stopPropagation?.()
              onToggleLocation(!!(e.detail as any).value)
            }}
          />
          <Text className="ped-loc-text">{location ? `${location.latitude?.toFixed(5)}, ${location.longitude?.toFixed(5)}` : '未关联位置'}</Text>
        </View>
      </View>

      <View className="ped-section">
        <Picker mode="selector" range={durationRange} value={durationIdx} onChange={(e) => onChangeDuration(Number((e.detail as any).value))}>
          <View className="ped-picker ped-picker--sm"><Text>{durationRange[durationIdx]}</Text></View>
        </Picker>
      </View>

      <View className="ped-actions">
        <View className="ped-btn secondary" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={(e) => { (e as any).stopPropagation?.(); onBack() }}>
          <Text>返回</Text>
        </View>
        <View className="ped-btn primary" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={(e) => { (e as any).stopPropagation?.(); onSubmit() }}>
          <Text>发布</Text>
        </View>
      </View>
    </View>
  )
}
