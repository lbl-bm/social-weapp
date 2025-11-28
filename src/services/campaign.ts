import { get } from './api'

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms))

export type CampaignSummary = {
  id: string
  type: 'campaign'
  title: string
  description: string
  banner?: string
  tag?: string
  ctaText?: string
  heat?: number
  reward?: string
  startDate?: string
  endDate?: string
}

export type CampaignDetail = CampaignSummary & {
  body: string[]
  tips: string[]
  timeline: { title: string; desc: string }[]
}

export async function fetchCampaignSummaries(seed = 0): Promise<CampaignSummary[]> {
  try {
    const resp = await get<CampaignSummary[]>('/v1/campaigns')
    if (Array.isArray(resp) && resp.length) {
      return resp.map((item) => ({ ...item, type: 'campaign' }))
    }
  } catch {
    // mock fallback
  }

  await delay(180)
  const base: CampaignSummary[] = [
    {
      id: 'camp-1',
      type: 'campaign',
      title: '城市心墙打卡月',
      description: '参与城市心墙打卡，上传照片即可获得额外曝光与徽章奖励。',
      banner: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900',
      tag: '官方活动',
      ctaText: '立即参与',
      heat: 3200 + seed,
      reward: '专属头像框',
      startDate: '2025-05-01',
      endDate: '2025-05-30',
    },
    {
      id: 'camp-2',
      type: 'campaign',
      title: '心墙故事征集',
      description: '分享你的心墙故事，通过审核即可登上首页推荐。',
      banner: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900',
      tag: '征集',
      ctaText: '提交故事',
      heat: 2100 + seed,
      reward: '线下见面名额',
      startDate: '2025-05-10',
      endDate: '2025-06-10',
    },
    {
      id: 'camp-3',
      type: 'campaign',
      title: '心墙公益共建',
      description: '与公益组织合作，共建温暖心墙，作品将捐赠至社区展览。',
      banner: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=900',
      tag: '公益',
      ctaText: '报名参与',
      heat: 1800 + seed,
      reward: '公益证书',
      startDate: '2025-06-01',
      endDate: '2025-06-30',
    },
  ]
  return base
}

export async function fetchCampaignDetail(id: string): Promise<CampaignDetail> {
  try {
    const resp = await get<CampaignDetail>('/v1/campaigns/detail', { id })
    if (resp && resp.id) return resp
  } catch {
    // mock fallback
  }

  await delay(200)
  const summary = (await fetchCampaignSummaries()).find((c) => c.id === id) || {
    id,
    type: 'campaign',
    title: '运营活动',
    description: '敬请期待官方运营活动。',
  }

  return {
    ...summary,
    body: [
      '活动期间内完成打卡或发布作品即可参与抽奖，并获得加权曝光。',
      '作品需原创，内容需积极向上，禁止搬运他人素材。',
    ],
    tips: ['若遇到问题，可在设置页联系官方运营', '部分奖励需在活动结束后统一发放'],
    timeline: [
      { title: '报名阶段', desc: '5月1日 - 5月10日，提交作品即可自动报名' },
      { title: '展示阶段', desc: '5月11日 - 5月30日，精选内容将在心墙首页展示' },
      { title: '结果公布', desc: '6月1日，官方将通知获奖名单并发放奖励' },
    ],
  }
}

