// Home 的 Model：定义领域数据与纯函数

// 返回首页标题（此处为示例，可扩展为从服务端获取）
export function getWelcomeTitle(): string {
  return '发现有趣的人'
}

// 兴趣标签类型
export interface InterestTag {
  id: string
  name: string
  icon: string
}

// Banner 与头像条目类型
export interface BannerItem { src: string }
export interface AvatarItem { src: string; title: string }

// 用户卡片类型
export interface UserCard {
  id: string
  avatar: string
  nickname: string
  age: number
  gender: 'male' | 'female'
  location: string
  tags: string[]
  signature: string
  distance?: string
}

// 获取热门兴趣标签
export function getHotInterests(): InterestTag[] {
  return [
    { id: '1', name: '音乐', icon: 'music' },
    { id: '2', name: '绘画', icon: 'palette' },
    { id: '3', name: '阅读', icon: 'book' },
    { id: '4', name: '足球', icon: 'football' },
    { id: '5', name: '游戏', icon: 'gamepad' },
    { id: '6', name: '羽毛球', icon: 'activity' },
    { id: '7', name: '电影', icon: 'film' },
    { id: '8', name: '旅行', icon: 'plane' },
  ]
}

// 获取推荐用户列表（Mock 数据）
export function getRecommendUsers(): UserCard[] {
  return [
    {
      id: '1',
      avatar: 'https://picsum.photos/200/200?random=1',
      nickname: '小明',
      age: 25,
      gender: 'male',
      location: '北京·朝阳区',
      tags: ['音乐', '摄影', '旅行'],
      signature: '热爱生活，喜欢交朋友',
      distance: '1.2km'
    },
    {
      id: '2',
      avatar: 'https://picsum.photos/200/200?random=2',
      nickname: '小红',
      age: 23,
      gender: 'female',
      location: '上海·浦东新区',
      tags: ['绘画', '电影', '咩啡'],
      signature: '寻找同频的你',
      distance: '3.5km'
    },
    {
      id: '3',
      avatar: 'https://picsum.photos/200/200?random=3',
      nickname: '阿强',
      age: 27,
      gender: 'male',
      location: '深圳·南山区',
      tags: ['足球', '游戏', '编程'],
      signature: '代码改变世界',
      distance: '800m'
    },
    {
      id: '4',
      avatar: 'https://picsum.photos/200/200?random=4',
      nickname: '小莲',
      age: 24,
      gender: 'female',
      location: '杭州·西湖区',
      tags: ['瑜伽', '阅读', '茶艺'],
      signature: '保持平静，享受当下',
      distance: '5.1km'
    },
  ]
}

// 获取 Banner 列表（Mock 数据）
export function getBanners(): BannerItem[] {
  return [
    { src: 'https://picsum.photos/800/300?random=11' },
    { src: 'https://picsum.photos/800/300?random=12' },
    { src: 'https://picsum.photos/800/300?random=13' },
  ]
}

// 获取圆形头像列表（Mock 数据）
export function getAvatarStrip(): AvatarItem[] {
  return [
    { src: 'https://picsum.photos/100/100?random=21', title: '音乐' },
    { src: 'https://picsum.photos/100/100?random=22', title: '旅行' },
    { src: 'https://picsum.photos/100/100?random=23', title: '摄影' },
    { src: 'https://picsum.photos/100/100?random=24', title: '阅读' },
    { src: 'https://picsum.photos/100/100?random=25', title: '运动' },
  ]
}