import lane from '@/assets/journal/lane.jpg'
import type { DiscoverResponse, FeedItem } from '@/modules/discover/types'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function generateMockFeedItems(): FeedItem[] {
  const items: FeedItem[] = []
  const now = Date.now()

  for (let i = 1; i <= 15; i++) {
    items.push({
      type: 'post',
      id: `post-${i}`,
      author: {
        id: `user-${i}`,
        nickname: i % 3 === 1 ? '小美' : i % 3 === 2 ? '小明' : `用户${i}`,
        avatar: '',
      },
      text:
        i % 3 === 1
          ? '今天天气真好，适合出去走走'
          : i % 3 === 2
            ? '分享一些生活中的小确幸。有时候是热门的观点，有时候是想要讨论的问题。'
            : `这是第 ${i} 条动态内容，记录一下今天的心情`,
      images: i % 5 === 0 ? [lane] : undefined,
      tags: [{ id: `tag-${i}`, name: i % 2 === 0 ? '生活分享' : '日常记录' }],
      counters: {
        likes: 5 + i,
        comments: 2 + (i % 7),
        shares: i % 3,
      },
      ts: now - i * 2 * 60000,
    })
  }

  const topicDefs = [
    { id: 'topic1', name: '摄影技巧', desc: '分享摄影心得' },
    { id: 'topic2', name: '旅行攻略', desc: '目的地与路线' },
    { id: 'topic3', name: '编程问答', desc: '前端/后端交流' },
  ]
  topicDefs.forEach((t, idx) => {
    items.push({
      type: 'topic',
      id: `topic-${idx + 1}`,
      topic: { id: t.id, name: t.name, description: t.desc },
      author: { id: `user-topic${idx + 1}`, nickname: `话题作者${idx + 1}`, avatar: '' },
      content: `${t.name} 经验分享 ${idx + 1}`,
      ts: now - (16 + idx) * 3 * 60000,
    })
  })

  const userDefs = [
    { id: 'card1', nickname: '新用户', city: '北京', intro: '喜欢旅行和摄影', tags: ['旅行', '摄影'] },
    { id: 'card2', nickname: '程序员', city: '上海', intro: '热爱编程与分享', tags: ['编程', '分享'] },
    { id: 'card3', nickname: '运动员', city: '杭州', intro: '热爱运动，喜欢跑步', tags: ['运动'] },
    { id: 'card4', nickname: '美食家', city: '成都', intro: '川菜迷', tags: ['美食', '探店'] },
  ]
  userDefs.forEach((u, idx) => {
    items.push({
      type: 'user_card',
      id: `user-card-${idx + 1}`,
      user: {
        id: u.id,
        nickname: u.nickname,
        avatar: '',
        city: u.city,
        intro: u.intro,
        tags: u.tags.map((name, i) => ({ id: `u${idx + 1}-tag-${i + 1}`, name })),
      },
    })
  })

  return items.sort((a, b) => {
    const tsA = 'ts' in a ? a.ts : now
    const tsB = 'ts' in b ? b.ts : now
    return tsB - tsA
  })
}

export async function mockFetchDiscoverFeed(cursor?: string): Promise<DiscoverResponse> {
  await delay(300)
  const items = generateMockFeedItems()
  return {
    items,
    cursor: undefined,
    hasMore: false,
  }
}
