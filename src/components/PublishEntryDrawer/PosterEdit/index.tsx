import React from 'react'
import { View, Text, Image, Switch, Input, Textarea } from '@tarojs/components'
import type { PosterFormData, PublishScope, Location } from '../types'
import './index.scss'

type Props = {
  form: PosterFormData
  onTitleChange: (v: string) => void
  onTextChange: (v: string) => void
  onChooseImage: () => void
  onToggleLocation: (on: boolean) => void
  onSelectScope: (s: PublishScope) => void
  onBack: () => void
  onSubmit: () => void
}

export default function PosterEdit({
  form,
  onTitleChange,
  onTextChange,
  onChooseImage,
  onToggleLocation,
  onSelectScope,
  onBack,
  onSubmit,
}: Props) {
  const { title, text, image, useLocation, location, scope } = form
  return (
    <View className="ped-poster">
      <View className="ped-header">
        <Text className="ped-title">贴墙纸</Text>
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
          placeholder="输入标题"
          placeholderStyle="color:#cccccc"
          onInput={(e) => onTitleChange(e.detail.value)}
        />
        
        <View className="ped-divider" />

        <Textarea
          className="ped-textarea"
          value={text}
          placeholder="记录这一刻的想法..."
          placeholderStyle="color:#cccccc"
          maxlength={500}
          onInput={(e) => onTextChange(e.detail.value)}
        />
      </View>

      <View className="ped-media-section">
        <View className="ped-image-uploader" onClick={onChooseImage}>
          {image ? (
            <Image className="ped-image-preview" src={image} mode="aspectFill" />
          ) : (
            <View className="ped-image-placeholder">
              <Text className="ped-icon">+</Text>
              <Text className="ped-hint">添加图片</Text>
            </View>
          )}
        </View>
      </View>

      <View className="ped-options">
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
