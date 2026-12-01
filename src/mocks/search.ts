import river from '@/assets/journal/river.jpg'
import lane from '@/assets/journal/lane.jpg'
import desk from '@/assets/journal/desk.jpg'
/**
 * 搜索Mock数据
 */

import type { WaterfallItem } from '@/components/WaterfallList'

// 搜索历史存储
let searchHistoryStore: string[] = []

/**
 * 搜索内容
 */
export function mockSearchContent(keyword: string): Promise<WaterfallItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 模拟搜索结果
      const results: WaterfallItem[] = []
      
      // 根据关键词生成不同的结果
      if (keyword.includes('咖啡') || keyword.includes('coffee')) {
        results.push(
          {
            id: 's-p-1',
            type: 'poster',
            image: desk,
            title: '今日份的咖啡时光',
            authorAvatar: '',
            authorName: '咖啡爱好者',
            cofit: 42,
          },
          {
            id: 's-p-2',
            type: 'poster',
            image: desk,
            title: '手冲咖啡的艺术',
            authorAvatar: '',
            authorName: '咖啡师',
            cofit: 38,
          }
        )
      }
      
      if (keyword.includes('阅读') || keyword.includes('读书')) {
        results.push(
          {
            id: 's-p-3',
            type: 'poster',
            image: desk,
            title: '周末阅读时光',
            authorAvatar: '',
            authorName: '书虫',
            cofit: 35,
          }
        )
      }
      
      if (keyword.includes('音乐')) {
        results.push(
          {
            id: 's-p-4',
            type: 'poster',
            image: lane,
            title: '今日歌单分享',
            authorAvatar: '',
            authorName: '音乐人',
            cofit: 56,
          }
        )
      }
      
      // 如果没有匹配的结果，返回一些通用结果
      if (results.length === 0) {
        results.push(
          {
            id: 's-p-5',
            type: 'poster',
            image: river,
            title: '城市漫步记录',
            authorAvatar: '',
            authorName: '城市探索者',
            cofit: 28,
          },
          {
            id: 's-p-6',
            type: 'poster',
            image: lane,
            title: '生活的美好瞬间',
            authorAvatar: '',
            authorName: '摄影师',
            cofit: 31,
          }
        )
      }
      
      resolve(results)
    }, 500)
  })
}

/**
 * 获取搜索历史
 */
export function mockGetSearchHistory(): Promise<string[]> {
  return Promise.resolve([...searchHistoryStore])
}

/**
 * 添加搜索历史
 */
export function mockAddSearchHistory(keyword: string): Promise<void> {
  return new Promise((resolve) => {
    // 移除重复项
    searchHistoryStore = searchHistoryStore.filter(item => item !== keyword)
    // 添加到开头
    searchHistoryStore.unshift(keyword)
    // 最多保留10条
    if (searchHistoryStore.length > 10) {
      searchHistoryStore = searchHistoryStore.slice(0, 10)
    }
    resolve()
  })
}

/**
 * 清空搜索历史
 */
export function mockClearSearchHistory(): Promise<void> {
  return new Promise((resolve) => {
    searchHistoryStore = []
    resolve()
  })
}
