import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import { SwitchItem } from '../components/SwitchItem'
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
        <SwitchItem label="点赞提醒" checked={notifyLike} onChange={setNotifyLike} />
        <SwitchItem label="评论提醒" checked={notifyComment} onChange={setNotifyComment} />
        <SwitchItem label="关注提醒" checked={notifyFollow} onChange={setNotifyFollow} />
      </View>

      <View className="section">
        <Text className="section-title">隐私</Text>
        <SwitchItem label="仅好友可见" checked={privacyFriendsOnly} onChange={setPrivacyFriendsOnly} />
        <SwitchItem label="匿名展示昵称" checked={privacyAnonymous} onChange={setPrivacyAnonymous} />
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
