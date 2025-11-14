import type { DiscoverResponse, FeedItem } from '../domain/DiscoverDomain'
import { get, API_BASE_URL } from '@/services/api'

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
        nickname: i % 3 === 1 ? 'Helena' : i % 3 === 2 ? 'Daniel' : `User${i}`,
        avatar: '',
      },
      text:
        i % 3 === 1
          ? 'Post description'
          : i % 3 === 2
          ? "Body text for a post. Since it's a social app, sometimes it's a hot take, and sometimes it's a question."
          : `这是第 ${i} 条动态内容`,
      images: i % 5 === 0 ? ['https://via.placeholder.com/400'] : undefined,
      tags: [{ id: `tag-${i}`, name: i % 2 === 0 ? 'Group Name' : '分组名称' }],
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
      author: { id: `user-topic${idx + 1}`, nickname: `TopicAuthor${idx + 1}`, avatar: '' },
      content: `${t.name} 经验分享 ${idx + 1}`,
      ts: now - (16 + idx) * 3 * 60000,
    })
  })

  const userDefs = [
    { id: 'card1', nickname: 'NewUser', city: '北京', intro: '喜欢旅行和摄影', tags: ['旅行', '摄影'] },
    { id: 'card2', nickname: 'Coder', city: '上海', intro: '热爱编程与分享', tags: ['编程', '分享'] },
    { id: 'card3', nickname: 'Runner', city: '杭州', intro: '马拉松爱好者', tags: ['运动'] },
    { id: 'card4', nickname: 'Foodie', city: '成都', intro: '川菜迷', tags: ['美食', '探店'] },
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

export async function fetchDiscoverFeed(cursor?: string): Promise<DiscoverResponse> {
  console.log('fetchDiscoverFeed called with cursor:', cursor)
  console.log('API_BASE_URL:', API_BASE_URL)
  console.log('NODE_ENV:', process.env.NODE_ENV)
  
  // 开发环境强制使用 mock 数据
  // 如果 API_BASE_URL 是 localhost，或者不在生产环境，都使用 mock
  // 为了开发方便，暂时强制使用 mock 数据
  const useMock = true // 暂时强制使用 mock，后续可以根据需要调整
  console.log('useMock:', useMock, 'TARO_ENV:', process.env.TARO_ENV)

  if (useMock) {
    console.log('Using mock data')
    await delay(300)
    const items = generateMockFeedItems()
    console.log('Generated mock items:', items.length)
    return {
      items,
      cursor: undefined,
      hasMore: false,
    }
  }

  // 生产环境尝试调用真实 API，失败则回退到 mock
  try {
    const params: Record<string, any> = {}
    if (cursor) params.cursor = cursor

    console.log('Calling real API:', '/v1/discover', params)
    const response = await get<DiscoverResponse>('/v1/discover', params)
    console.log('Real API response:', response)
    
    // 如果返回的数据为空或无效，也使用 mock 数据
    if (!response || !response.items || response.items.length === 0) {
      console.warn('API返回空数据，使用mock数据')
      throw new Error('API返回空数据')
    }
    
    return response
  } catch (error) {
    console.warn('API调用失败，使用mock数据:', error)
    await delay(300)
    const items = generateMockFeedItems()
    console.log('Returning fallback mock items:', items.length)
    return {
      items,
      cursor: undefined,
      hasMore: false,
    }
  }
}

