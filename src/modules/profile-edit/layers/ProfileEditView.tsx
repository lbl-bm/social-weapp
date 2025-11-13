import React from 'react'
import { View, Text, Button, Image, Input, Textarea } from '@tarojs/components'
import './ProfileEditView.scss'

interface ProfileEditViewProps {
  avatar: string
  nickname: string
  city: string
  intro: string
  introLength: number
  loading: boolean
  onChooseAvatar: () => void
  onNicknameChange: (value: string) => void
  onCityChange: (value: string) => void
  onSelectCity: () => void
  onIntroChange: (value: string) => void
  onSubmit: () => void
}

export default function ProfileEditView(props: ProfileEditViewProps) {
  const {
    avatar,
    nickname,
    city,
    intro,
    introLength,
    loading,
    onChooseAvatar,
    onNicknameChange,
    onCityChange,
    onSelectCity,
    onIntroChange,
    onSubmit,
  } = props

  return (
    <View className="profile-edit">
      <View className="profile-edit__avatar">
        <Image
          className="profile-edit__avatar-image"
          src={avatar || 'https://picsum.photos/200/200?random=10'}
          mode="aspectFill"
        />
        <Button className="profile-edit__avatar-button" onClick={onChooseAvatar} onTap={onChooseAvatar}>
          更换头像
        </Button>
      </View>

      <View className="profile-edit__form">
        <View className="form-item">
          <Text className="form-item__label">昵称</Text>
          <Input
            className="form-item__input"
            value={nickname}
            placeholder="请输入昵称"
            maxlength={20}
            onInput={(e) => onNicknameChange(e.detail.value)}
          />
        </View>

        <View className="form-item">
          <Text className="form-item__label">城市</Text>
          <View className="form-item__row">
            <Input
              className="form-item__input"
              value={city}
              placeholder="输入所在城市"
              onInput={(e) => onCityChange(e.detail.value)}
            />
            <Button className="form-item__minor" onClick={onSelectCity} onTap={onSelectCity}>
              选择
            </Button>
          </View>
        </View>

        <View className="form-item">
          <Text className="form-item__label">个人简介</Text>
          <Textarea
            className="form-item__textarea"
            value={intro}
            maxlength={120}
            placeholder="简单介绍一下自己"
            onInput={(e) => onIntroChange(e.detail.value)}
          />
          <Text className="form-item__tip">{introLength}/120</Text>
        </View>
      </View>

      <Button
        className="profile-edit__submit"
        onClick={onSubmit}
        onTap={onSubmit}
        loading={loading}
        disabled={loading}
      >
        保存
      </Button>
    </View>
  )
}
