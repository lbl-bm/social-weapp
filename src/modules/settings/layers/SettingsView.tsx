import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import './SettingsView.scss'

type Props = {
  avatar: string
  nickname: string
  notifyLike: boolean
  notifyComment: boolean
  notifyFollow: boolean
  privacyFriendsOnly: boolean
  privacyAnonymous: boolean
  locationEnabled: boolean
  setNotifyLike: (v: boolean) => void
  setNotifyComment: (v: boolean) => void
  setNotifyFollow: (v: boolean) => void
  setPrivacyFriendsOnly: (v: boolean) => void
  setPrivacyAnonymous: (v: boolean) => void
  handleToggleLocation: () => void
  handleSave: () => void
  handleAbout: () => void
  handleLogout: () => void
}

export default function SettingsView({
  avatar,
  nickname,
  notifyLike,
  notifyComment,
  notifyFollow,
  privacyFriendsOnly,
  privacyAnonymous,
  locationEnabled,
  setNotifyLike,
  setNotifyComment,
  setNotifyFollow,
  setPrivacyFriendsOnly,
  setPrivacyAnonymous,
  handleToggleLocation,
  handleSave,
  handleAbout,
  handleLogout,
}: Props) {
  return (
    <View className="settings-container">
      <View className="section">
        <Text className="section-title">账户</Text>
        <View className="item">
          {avatar ? <Image className="avatar" src={avatar} mode="aspectFill" /> : <View className="avatar" />}
          <View className="meta">
            <Text className="name">{nickname}</Text>
          </View>
        </View>
      </View>

      <View className="section">
        <Text className="section-title">通知</Text>
        <View className="item">
          <Text className="label">点赞提醒</Text>
          <View className={notifyLike ? 'toggle on' : 'toggle'} onClick={() => setNotifyLike(!notifyLike)}>
            <View className="knob" />
          </View>
        </View>
        <View className="item">
          <Text className="label">评论提醒</Text>
          <View className={notifyComment ? 'toggle on' : 'toggle'} onClick={() => setNotifyComment(!notifyComment)}>
            <View className="knob" />
          </View>
        </View>
        <View className="item">
          <Text className="label">关注提醒</Text>
          <View className={notifyFollow ? 'toggle on' : 'toggle'} onClick={() => setNotifyFollow(!notifyFollow)}>
            <View className="knob" />
          </View>
        </View>
      </View>

      <View className="section">
        <Text className="section-title">隐私</Text>
        <View className="item">
          <Text className="label">仅好友可见</Text>
          <View className={privacyFriendsOnly ? 'toggle on' : 'toggle'} onClick={() => setPrivacyFriendsOnly(!privacyFriendsOnly)}>
            <View className="knob" />
          </View>
        </View>
        <View className="item">
          <Text className="label">匿名展示昵称</Text>
          <View className={privacyAnonymous ? 'toggle on' : 'toggle'} onClick={() => setPrivacyAnonymous(!privacyAnonymous)}>
            <View className="knob" />
          </View>
        </View>
        <View className="item item-stack">
          <View className="item-row">
            <Text className="label">开启定位权限</Text>
            <View className={locationEnabled ? 'toggle on' : 'toggle'} onClick={handleToggleLocation}>
              <View className="knob" />
            </View>
          </View>
          <Text className="item-hint">定位用于展示附近的心墙地图气泡，可在系统设置 &gt; 权限中随时变更。</Text>
        </View>
      </View>

      <View className="section">
        <Text className="section-title">通用</Text>
        <View className="item">
          <Text className="label">关于</Text>
          <View className="btn" onClick={handleAbout}><Text>查看</Text></View>
        </View>
        <View className="item">
          <Text className="label">登出</Text>
          <View className="btn danger" onClick={handleLogout}><Text>退出登录</Text></View>
        </View>
      </View>

      <View className="footer">
        <View className="save-btn" onClick={handleSave}><Text>保存设置</Text></View>
      </View>
    </View>
  )
}
