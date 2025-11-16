// 活动页领域模型

// Banner 活动/广告
export interface Banner {
  id: string
  title: string
  image: string
  link?: string
  type: 'activity' | 'ad'
}

// 标签项
export interface TagItem {
  id: string
  name: string
  category: string
  description?: string
  postCount?: number
}

// 热搜项
export interface HotSearchItem {
  id: string
  keyword: string
  rank: number
  hot?: boolean
}

// 推荐话题
export interface Topic {
  id: string
  name: string
  description?: string
  cover?: string
  postCount?: number
  followerCount?: number
}

// 活动页数据响应
export interface ActivitiesResponse {
  hotSearches: HotSearchItem[]
  banners: Banner[]
  hotTags: TagItem[]
  recommendedTopics: Topic[]
}

