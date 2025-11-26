import React from 'react'
import { View, Text, Image, Switch } from '@tarojs/components'
import Input from '@/components/common/Form/Input'
import Textarea from '@/components/common/Form/Textarea'
import './index.scss'

// 位置类型（与父组件保持一致）
type Location = { latitude: number; longitude: number } | null

type Props = {
  title: string
  text: string
  image?: string
  useLocation: boolean
  location?: Location
  scope: 'activity' | 'topic' | 'profile'
  onTitleChange: (v: string) => void
  onTextChange: (v: string) => void
  onChooseImage: () => void
  onToggleLocation: (on: boolean) => void
  onSelectScope: (s: 'activity' | 'topic' | 'profile') => void
  onBack: () => void
  onSubmit: () => void
}

export default function PosterEdit({
  title,
  text,
  image,
  useLocation,
  location,
  scope,
  onTitleChange,
  onTextChange,
  onChooseImage,
  onToggleLocation,
  onSelectScope,
  onBack,
  onSubmit,
}: Props) {
  return (
    <View className="ped-poster">
      <Text className="ped-title">贴墙纸</Text>

      <Input
        className="title"
        value={title}
        placeholder="输入标题"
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
        <View className="ped-image-row">
          {image ? (
            <Image className="ped-image" src={image} mode="aspectFill" />
          ) : (
            <View className="ped-image placeholder" />
          )}
          <View className="ped-mini-btn" hoverClass="ped-mini-btn--hover" hoverStayTime={60} onClick={(e) => { (e as any).stopPropagation?.(); onChooseImage() }}>
            <Text>选择图片</Text>
          </View>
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
