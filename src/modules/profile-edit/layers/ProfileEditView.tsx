import React from 'react'
import { View, Text, Button, Image, Input, Textarea } from '@tarojs/components'
import './ProfileEditView.scss'

interface ProfileEditViewProps {
  avatar: string
  nickname: string
  city: string
  age: string
  intro: string
  introLength: number
  loading: boolean
  handleChooseAvatar: () => void
  handleNicknameChange: (value: string) => void
  handleCityChange: (value: string) => void
  handleSelectCity: () => void
  handleAgeChange: (value: string) => void
  handleIntroChange: (value: string) => void
  handleSubmit: () => void
}

export default function ProfileEditView(props: ProfileEditViewProps) {
  const {
    avatar,
    nickname,
    city,
    age,
    intro,
    introLength,
    loading,
    handleChooseAvatar,
    handleNicknameChange,
    handleCityChange,
    handleSelectCity,
    handleAgeChange,
    handleIntroChange,
    handleSubmit,
  } = props

  return (
    <View className="profile-edit">
      <View className="profile-edit__avatar">
        <Image
          className="profile-edit__avatar-image"
          src={avatar || 'https://picsum.photos/200/200?random=10'}
          mode="aspectFill"
        />
        <Button className="profile-edit__avatar-button" onClick={handleChooseAvatar} onTap={handleChooseAvatar}>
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
            placeholderStyle="color:#cccccc"
            maxlength={20}
            onInput={(e) => handleNicknameChange(e.detail.value)}
          />
        </View>

        <View className="form-item">
          <Text className="form-item__label">城市</Text>
          <View className="form-item__row">
            <Input
              className="form-item__input"
              value={city}
              placeholder="输入所在城市"
              placeholderStyle="color:#cccccc"
              onInput={(e) => handleCityChange(e.detail.value)}
            />
            <Button className="form-item__minor" onClick={handleSelectCity} onTap={handleSelectCity}>
              选择
            </Button>
          </View>
        </View>

        <View className="form-item">
          <Text className="form-item__label">年龄</Text>
          <Input
            className="form-item__input"
            value={age}
            type="number"
            maxlength={3}
            placeholder="请输入年龄（可选）"
            placeholderStyle="color:#cccccc"
            onInput={(e) => handleAgeChange(e.detail.value)}
          />
        </View>

        <View className="form-item">
          <Text className="form-item__label">个人简介</Text>
          <Textarea
            className="form-item__textarea"
            value={intro}
            maxlength={120}
            placeholder="简单介绍一下自己"
            placeholderStyle="color:#cccccc"
            onInput={(e) => handleIntroChange(e.detail.value)}
          />
          <Text className="form-item__tip">{introLength}/120</Text>
        </View>
      </View>

      <Button
        className="profile-edit__submit"
        onClick={handleSubmit}
        onTap={handleSubmit}
        loading={loading}
        disabled={loading}
      >
        保存
      </Button>
    </View>
  )
}
