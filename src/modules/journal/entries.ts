import lane from '@/assets/journal/lane.jpg'
import river from '@/assets/journal/river.jpg'
import desk from '@/assets/journal/desk.jpg'

export type JournalEntry = {
  id: string
  category: '摄影' | '散步' | '手记'
  title: string
  author: string
  place: string
  time: string
  image: string
  alt: string
  body: string[]
  conversation: string
}

export const entries: JournalEntry[] = [
  {
    id: 'green-window', category: '摄影', title: '绿窗下的午后', author: '阿栀', place: '青禾巷', time: '14:32', image: lane,
    alt: '老巷里的绿色窗框、斑驳树影和门边的一张红凳',
    body: ['从青禾巷拐进去时，先看到的不是窗，是门边那张小红凳。太阳刚好照到它的一半。', '我靠着对面的台阶待了一会儿。风每来一次，窗框上的影子就往旁边挪一点。等我收起相机，凳子已经整个回到了阴凉里。'],
    conversation: '我也喜欢这条巷子，再往里走还有一排旧信箱。'
  },
  {
    id: 'river-walk', category: '散步', title: '沿河多走一站', author: '石榴', place: '南岸步道', time: '09:18', image: river,
    alt: '树荫下临水的步道，远处一座桥横跨河面',
    body: ['在桥头提前一站下车，沿着栏杆走到渡口。水面几乎没有波纹，树梢的风却吹得很响。', '桥洞下面有一段不用晒太阳的路。慢慢走十来分钟，在第二个台阶坐下，正好看见对岸。'],
    conversation: '试过傍晚走这一段，水的颜色会再深一点。'
  },
  {
    id: 'coffee-notes', category: '手记', title: '把空白留给周末', author: '南窗', place: '木棉书屋', time: '16:05', image: desk,
    alt: '窗边木桌上的手写本、咖啡杯以及斜落的日光',
    body: ['把手机留在包里，在书屋最里面的窗边摊开本子。原想记完一张长长的清单，结果只写了日期。', '咖啡凉了一会儿，倒是想起两件可以划掉的小事。剩下的半页，我决定留给下一个周末。'],
    conversation: '那张靠窗的木桌，是我每次去最想坐的地方。'
  }
]
