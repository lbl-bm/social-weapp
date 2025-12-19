/**
 * 验证工具函数
 */

/**
 * 验证手机号
 */
export function isValidPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

/**
 * 验证邮箱
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/**
 * 验证URL
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 验证昵称（2-20个字符，支持中英文数字）
 */
export function isValidNickname(nickname: string): boolean {
  return /^[\u4e00-\u9fa5a-zA-Z0-9]{2,20}$/.test(nickname)
}

/**
 * 验证标签（1-20个字符）
 */
export function isValidTag(tag: string): boolean {
  return tag.length >= 1 && tag.length <= 20
}
