export interface Banner {
  id: string
  title: string
  image: string
  link?: string
  type: 'activity' | 'ad'
}

export interface TagItem {
  id: string
  name: string
  category: string
  description?: string
  postCount?: number
}

export interface HotSearchItem {
  id: string
  keyword: string
  rank: number
  hot?: boolean
}

export interface Topic {
  id: string
  name: string
  description?: string
  cover?: string
  postCount?: number
  followerCount?: number
}

export interface ActivitiesResponse {
  hotSearches: HotSearchItem[]
  banners: Banner[]
  hotTags: TagItem[]
  recommendedTopics: Topic[]
}
