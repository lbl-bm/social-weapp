/**
 * 日期处理工具函数
 */

/**
 * 格式化日期为 YYYY-MM-DD
 */
export function formatDate(date: Date | string | number): string {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 格式化时间为相对时间（如：刚刚、5分钟前、1小时前）
 */
export function formatRelativeTime(timestamp: number): string {
  const now = Date.now()
  const diff = now - timestamp
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (seconds < 60) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  
  return formatDate(timestamp)
}

/**
 * 获取日期范围
 */
export function getDateRange(endDate: string, days: number): string[] {
  const dates: string[] = []
  const end = new Date(endDate)
  
  for (let i = 0; i < days; i++) {
    const current = new Date(end)
    current.setDate(end.getDate() - i)
    dates.push(formatDate(current))
  }
  
  return dates
}

/**
 * 判断是否为今天
 */
export function isToday(date: string | Date): boolean {
  const today = formatDate(new Date())
  const target = typeof date === 'string' ? date : formatDate(date)
  return today === target
}

/**
 * 获取今天的日期字符串
 */
export function getToday(): string {
  return formatDate(new Date())
}

/**
 * 日期加减天数
 */
export function addDays(date: string | Date, days: number): string {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return formatDate(d)
}
