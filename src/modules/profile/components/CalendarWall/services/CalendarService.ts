/**
 * CalendarWall 的业务逻辑层
 * 负责日期计算等纯业务逻辑
 */
import dayjs from '@/utils/dayjs'

/**
 * 从指定日期开始生成连续的日期数组
 * @param count 日期数量
 * @param startDate 起始日期 (YYYY-MM-DD)
 * @returns 日期字符串数组
 */
export function rangeFromStart(count: number, startDate: string): string[] {
  const arr: string[] = []
  for (let i = 0; i < count; i++) {
    arr.push(dayjs(startDate).add(i, 'day').format('YYYY-MM-DD'))
  }
  return arr
}

/**
 * 获取指定日期所在月的第一天
 * @param date 日期字符串 (YYYY-MM-DD)
 * @returns 月初日期字符串
 */
export function startOfMonthStr(date: string): string {
  return dayjs(date).startOf('month').format('YYYY-MM-DD')
}

/**
 * 获取指定日期所在周的周一（以周一为一周开始）
 * @param date 日期字符串 (YYYY-MM-DD)
 * @returns 周一日期字符串
 */
export function startOfWeekStr(date: string): string {
  const d = typeof date === 'string' ? new Date(date) : new Date()
  const wd = d.getDay() // 0=周日, 1=周一 ...
  const offset = wd === 0 ? -6 : 1 - wd // 以周一为一周开始
  const monday = new Date(d)
  monday.setDate(d.getDate() + offset)
  return dayjs(monday).format('YYYY-MM-DD')
}

/**
 * 获取指定日期所在月的所有日期
 * @param date 日期字符串 (YYYY-MM-DD)
 * @returns 该月所有日期的字符串数组
 */
export function rangeMonth(date: string): string[] {
  const start = dayjs(date).startOf('month')
  const firstMonth = start.format('M')
  const arr: string[] = []
  let i = 0
  while (true) {
    const cur = start.add(i, 'day')
    if (cur.format('M') !== firstMonth) break
    arr.push(cur.format('YYYY-MM-DD'))
    i += 1
  }
  return arr
}

/**
 * 格式化月份标签
 * @param date 日期字符串 (YYYY-MM-DD)
 * @returns 格式化后的月份字符串 (如: 2023年12月)
 */
export function formatMonthLabel(date: string): string {
  return dayjs(date).format('YYYY年M月')
}
