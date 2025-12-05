import React from 'react'
import { View, Text, Picker, Switch, Input, Textarea } from '@tarojs/components'
import type { MoodFormData, PublishScope, Location } from '../types'
import './index.scss'

type Props = {
  form: MoodFormData
  durationRange: string[]
  onTitleChange: (v: string) => void
  onTextChange: (v: string) => void
  onToggleLocation: (on: boolean) => void
  onChangeDuration: (idx: number) => void
  onSelectScope: (s: PublishScope) => void
  onBack: () => void
  onSubmit: () => void
}

export default function MoodEdit({
  form,
  durationRange,
  onTitleChange,
  onTextChange,
  onToggleLocation,
  onChangeDuration,
  onSelectScope,
  onBack,
  onSubmit,
}: Props) {
  const { title, text, useLocation, location, durationIdx, scope } = form
  return (
    <View className="ped-mood">
      <View className="ped-header">
        <Text className="ped-title">心情动态</Text>
        <View className="ped-scope-selector">
          {[
            { key: 'activity', label: '活动墙' },
            { key: 'topic', label: '话题墙' },
            { key: 'profile', label: '个人空间' },
          ].map((c) => (
            <View
              key={c.key}
              className={scope === (c.key as any) ? 'ped-chip active' : 'ped-chip'}
              onClick={() => onSelectScope(c.key as any)}
            >
              <Text>{c.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="ped-form-group">
        <Input
          className="ped-input ped-input--title"
          value={title}
          placeholder="输入标题（可选）"
          placeholderStyle="color:#cccccc"
          onInput={(e) => onTitleChange(e.detail.value)}
        />

        <View className="ped-divider" />

        <Textarea
          className="ped-textarea"
          value={text}
          placeholder="此刻的心情是..."
          placeholderStyle="color:#cccccc"
          maxlength={200}
          onInput={(e) => onTextChange(e.detail.value)}
        />
      </View>

      <View className="ped-options">
        <View className="ped-option-item">
          <View className="ped-option-label">
            <Text className="ped-icon-time">⏱️</Text>
            <Text>持续时间</Text>
          </View>
          <Picker 
            mode="selector" 
            range={durationRange} 
            value={durationIdx} 
            onChange={(e) => onChangeDuration(Number(e.detail.value))}
          >
            <View className="ped-picker">
              <Text>{durationRange[durationIdx]}</Text>
              <Text className="ped-arrow">›</Text>
            </View>
          </Picker>
        </View>

        <View className="ped-option-item">
          <View className="ped-option-label">
            <Text className="ped-icon-loc">📍</Text>
            <Text>显示位置</Text>
          </View>
          <View className="ped-option-control">
            {useLocation && location && (
              <Text className="ped-loc-text">{location.latitude.toFixed(2)}, {location.longitude.toFixed(2)}</Text>
            )}
            <Switch
              checked={useLocation}
              color="#FF6B6B"
              onChange={(e) => onToggleLocation(e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className="ped-actions">
        <View className="ped-btn secondary" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={onBack}>
          <Text>返回</Text>
        </View>
        <View className="ped-btn primary" hoverClass="ped-btn--hover" hoverStayTime={80} onClick={onSubmit}>
          <Text>发布</Text>
        </View>
      </View>
    </View>
  )
}
