/**
 * 格式化工具函数
 */

/**
 * 格式化数字（如：1000 -> 1k）
 */
export function formatNumber(num: number): string {
  if (num < 1000) return String(num)
  if (num < 10000) return `${(num / 1000).toFixed(1)}k`
  if (num < 100000) return `${(num / 10000).toFixed(1)}w`
  return `${Math.floor(num / 10000)}w`
}

/**
 * 截断文本
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

/**
 * 格式化距离（米转换为合适单位）
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) return `${Math.round(meters)}m`
  return `${(meters / 1000).toFixed(1)}km`
}

/**
 * 格式化百分比
 */
export function formatPercent(value: number, total: number): string {
  if (total === 0) return '0%'
  return `${Math.round((value / total) * 100)}%`
}
