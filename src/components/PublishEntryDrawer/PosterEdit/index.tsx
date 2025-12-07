import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import Input from '@/components/common/Form/Input'
import CustomSwitch from '@/components/common/CustomSwitch'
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

      <View className="ped-form-section">
        <Input
          className="ped-input--title"
          value={title}
          placeholder="输入标题"
          placeholderStyle="color:#cccccc"
          onInput={onTitleChange}
        />
        
        <View className="ped-divider" />

        <textarea
          className="ped-textarea-native"
          value={text}
          placeholder="记录这一刻的想法..."
          onInput={(e: any) => onTextChange(e.target.value)}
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

      <View className="ped-options-section">
        <View className="ped-option-row">
          <View className="ped-option-left">
            <Text className="ped-icon-loc">📍</Text>
            <Text className="ped-option-text">显示位置</Text>
          </View>
          <View className="ped-option-right">
            {useLocation && location && (
              <Text className="ped-loc-coords">{location.latitude.toFixed(2)}, {location.longitude.toFixed(2)}</Text>
            )}
            <CustomSwitch
              checked={useLocation}
              color="#FF6B6B"
              onChange={onToggleLocation}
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
