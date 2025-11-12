// Wall 的 Model：定义领域数据与纯函数

// 心愿卡片类型
export interface WishCard {
  id: string
  content: string
  author: string
  avatar: string
  likeCount: number
  commentCount: number
  createdAt: string
  tags: string[]
}

// 获取心愿墙示例数据
export function getWishCards(): WishCard[] {
  return [
    {
      id: '1',
      content: '希望能找到志同道合的朋友一起学习编程',
      author: '小明',
      avatar: 'https://picsum.photos/100/100?random=31',
      likeCount: 23,
      commentCount: 5,
      createdAt: '2024-11-10',
      tags: ['学习', '编程']
    },
    {
      id: '2',
      content: '想找个伙伴一起健身，互相监督',
      author: '小红',
      avatar: 'https://picsum.photos/100/100?random=32',
      likeCount: 15,
      commentCount: 3,
      createdAt: '2024-11-09',
      tags: ['运动', '健身']
    }
  ]
}

// 心愿标签类型
export interface WishTag {
  id: string
  name: string
  count: number
}

// 获取热门标签
export function getHotTags(): WishTag[] {
  return [
    { id: 't1', name: '交友', count: 156 },
    { id: 't2', name: '学习', count: 134 },
    { id: 't3', name: '运动', count: 98 },
    { id: 't4', name: '音乐', count: 87 },
    { id: 't5', name: '旅行', count: 76 }
  ]
}