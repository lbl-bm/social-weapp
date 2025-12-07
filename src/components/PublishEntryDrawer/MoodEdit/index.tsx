import React from 'react'
import { View, Text, Picker } from '@tarojs/components'
import Input from '@/components/common/Form/Input'
import CustomSwitch from '@/components/common/CustomSwitch'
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
      </View>

      <View className="ped-form-section">
        <Input
          className="ped-input--title"
          value={title}
          placeholder="输入标题（可选）"
          placeholderStyle="color:#cccccc"
          onInput={onTitleChange}
        />

        <View className="ped-divider" />

        <textarea
          className="ped-textarea-native"
          value={text}
          placeholder="此刻的心情是..."
          onInput={(e: any) => onTextChange(e.target.value)}
        />
      </View>

      <View className="ped-options-section">
        <View className="ped-option-row">
          <View className="ped-option-left">
            <Text className="ped-icon-time">⏱️</Text>
            <Text className="ped-option-text">持续时间</Text>
          </View>
          <Picker 
            mode="selector" 
            range={durationRange} 
            value={durationIdx} 
            onChange={(e) => onChangeDuration(Number(e.detail.value))}
          >
            <View className="ped-picker-btn">
              <Text>{durationRange[durationIdx]}</Text>
              <Text className="ped-arrow">›</Text>
            </View>
          </Picker>
        </View>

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
