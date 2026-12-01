export type Kind = '墙纸' | '待办' | '心情'
export type Post = {
  id: string
  kind: Kind
  author: string
  time: string
  title: string
  body: string
  art?: 'fold' | 'ripple'
  tasks?: string[]
  checked?: number[]
  likes: number
  replies: string[]
}

export const seeded: Post[] = [
  {
    id: 'fold',
    kind: '墙纸',
    author: '微末',
    time: '09:42',
    title: '折返',
    body: '用一条线反复折叠，做了一张新的桌面墙纸。',
    art: 'fold',
    likes: 12,
    replies: ['右边的线好像正在慢慢打开。', '留白刚好可以放桌面图标。'],
  },
  {
    id: 'weekend',
    kind: '待办',
    author: '一厘米',
    time: '09:16',
    title: '周六的一点小事',
    body: '记下三件想和朋友一起做的事。',
    tasks: ['把听完的唱片收回架上', '沿着江边跑三公里', '给老朋友打个电话'],
    checked: [0],
    likes: 4,
    replies: ['跑步那一项我也加到自己的清单了。'],
  },
  {
    id: 'pause',
    kind: '心情',
    author: '空行',
    time: '08:57',
    title: '今天，想慢半拍。',
    body: '把通知关了一会，终于听清了窗外的声音。',
    likes: 8,
    replies: ['耳机也摘下来试试。'],
  },
  {
    id: 'echo',
    kind: '墙纸',
    author: '回声',
    time: '08:24',
    title: '等高线',
    body: '一圈一圈，像回声，也像水面。',
    art: 'ripple',
    likes: 7,
    replies: ['喜欢这个黑白版本。'],
  },
  {
    id: 'reading',
    kind: '待办',
    author: '折页',
    time: '08:10',
    title: '读书之前',
    body: '给今天留一小段没有屏幕的时间。',
    tasks: ['清空书桌', '读完一章', '记下喜欢的一句'],
    checked: [],
    likes: 2,
    replies: [],
  },
  {
    id: 'train',
    kind: '心情',
    author: '留白',
    time: '07:46',
    title: '错过一班车之后',
    body: '站台安静了下来。再等六分钟，好像也没什么。',
    likes: 5,
    replies: [],
  },
]
