// Home 的纯视图组件：只负责展示与触发事件，不包含业务逻辑
import React from 'react'
import { View, Text, Image, ScrollView, Input } from '@tarojs/components'
import { InterestTag, UserCard } from '../model/HomeModel'
import './HomeView.scss'

// 视图组件的输入由 ViewModel 提供
type Props = {
  title: string
  // 搜索相关
  searchText: string
  onSearchInput: (v: string) => void
  onSearchSubmit: () => void
  interests: InterestTag[]
  selectedInterest: string
  // 轮播与头像条目
  banners: { src: string }[]
  avatars: { src: string; title: string }[]
  users: UserCard[]
  onSelectInterest: (id: string) => void
  onViewUser: (userId: string) => void
  gotoWall: () => void
}

export default function HomeView({ 
  title,
  searchText,
  onSearchInput,
  onSearchSubmit,
  interests, 
  selectedInterest, 
  banners,
  avatars,
  users, 
  onSelectInterest, 
  onViewUser 
}: Props) {
  return (
    <View className="home-container">
      {/* 顶部标题区 */}
      <View className="header">
        <Text className="header-title">{title}</Text>
        <Text className="header-subtitle">发现同频的TA</Text>
      </View>

      {/* 搜索框：圆角浅灰背景 */}
      <View className="search-bar">
        {/* 使用 Input 提供搜索输入，左侧用纯文本“搜索”代替图标 */}
        <Text className="search-label">搜索</Text>
        <Input 
          className="search-input" 
          value={searchText}
          placeholder="搜索话题、圈子或用户"
          onInput={(e) => onSearchInput(e.detail.value)}
          onConfirm={onSearchSubmit}
        />
      </View>

      {/* 兴趣标签区域 */}
      <View className="interest-section">
        <Text className="section-title">热门兴趣</Text>
        <ScrollView scrollX className="interest-list">
          {interests.map(interest => (
            <View 
              key={interest.id}
              className={`interest-tag ${selectedInterest === interest.id ? 'active' : ''}`}
              onClick={() => onSelectInterest(interest.id)}
            >
              <Text className="interest-text">{interest.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Banner：轮播示例（静态指示点） */}
      <View className="banner">
        {banners.length > 0 && (
          <Image className="banner__img" src={banners[0].src} mode="aspectFill" />
        )}
        <View className="banner__dots">
          <View className="dot dot--active"/>
          <View className="dot"/>
          <View className="dot"/>
        </View>
      </View>

      {/* 圆形头像横向列表 */}
      <View className="avatar-strip">
        <ScrollView scrollX className="avatar-strip__scroll">
          {avatars.map((it) => (
            <View key={it.title} className="avatar-item">
              <Image className="avatar" src={it.src} mode="aspectFill"/>
              <Text className="avatar-title">{it.title}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* 用户卡片区域 */}
      <View className="user-section">
        <View className="section-header">
          <Text className="section-title">附近的朋友</Text>
          <Text className="section-more">更多 {'>'}</Text>
        </View>
        
        <View className="user-list">
          {users.map(user => (
            <View 
              key={user.id} 
              className="user-card"
              onClick={() => onViewUser(user.id)}
            >
              {/* 用户头像 */}
              <Image 
                src={user.avatar} 
                className="user-avatar"
                mode="aspectFill"
              />
              
              {/* 用户信息 */}
              <View className="user-info">
                <View className="user-name-row">
                  <Text className="user-nickname">{user.nickname}</Text>
                  <Text className="user-age">{user.age}岁</Text>
                  <Text className="user-gender">
                    {user.gender === 'male' ? '男' : '女'}
                  </Text>
                </View>
                
                <View className="user-location">
                  <Text className="location-icon">定位</Text>
                  <Text className="location-text">{user.location}</Text>
                  {user.distance && (
                    <Text className="distance-text"> · {user.distance}</Text>
                  )}
                </View>
                
                <View className="user-tags">
                  {user.tags.map((tag, index) => (
                    <View key={index} className="tag">
                      <Text className="tag-text">{tag}</Text>
                    </View>
                  ))}
                </View>
                
                <Text className="user-signature">{user.signature}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}