// Home 的 ViewModel：负责状态管理与路由跳转等页面逻辑
import { useState } from 'react'
import Taro from '@tarojs/taro'
import { getWelcomeTitle, getHotInterests, getRecommendUsers, getBanners, getAvatarStrip, type InterestTag, type UserCard } from '../model/HomeModel'

export default function useHomeViewModel() {
  // 页面展示的标题（来自 Model）
  const title = getWelcomeTitle()

  // 搜索状态
  const [searchText, setSearchText] = useState('')

  // 兴趣标签列表
  const [interests] = useState<InterestTag[]>(getHotInterests())
  const [selectedInterest, setSelectedInterest] = useState<string>('')

  // 推荐用户列表
  const [users] = useState<UserCard[]>(getRecommendUsers())

  // Banner 与头像条目
  const [banners] = useState(getBanners())
  const [avatars] = useState(getAvatarStrip())

  // 选择兴趣标签
  const onSelectInterest = (id: string) => {
    setSelectedInterest(id === selectedInterest ? '' : id)
    // 这里可以根据选中的标签筛选用户列表
    Taro.showToast({ title: '筛选功能开发中', icon: 'none' })
  }

  // 查看用户详情
  const onViewUser = (userId: string) => {
    Taro.showToast({ title: `查看用户 ${userId} 详情`, icon: 'none' })
    // TODO: 跳转到用户详情页
    // Taro.navigateTo({ url: `/pages/user/detail?id=${userId}` })
  }

  // 搜索提交
  const onSearchSubmit = () => {
    Taro.showToast({ title: `搜索：${searchText}`, icon: 'none' })
  }

  // 搜索输入
  const onSearchInput = (v: string) => setSearchText(v)

  // 跳转到心愿墙页
  const gotoWall = () => {
    Taro.switchTab({ url: '/pages/wall/index' })
  }

  // ViewModel 输出给 View 的数据与行为
  return { 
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
    onViewUser,
    gotoWall 
  }
}