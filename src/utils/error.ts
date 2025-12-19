/**
 * 错误处理工具
 */

import Taro from '@tarojs/taro'
import { logger } from './logger'

/**
 * 错误码映射
 */
export const ERROR_CODE_MAP: Record<number, string> = {
  400: '请求参数错误',
  401: '登录已过期，请重新登录',
  403: '没有权限访问',
  404: '请求的资源不存在',
  500: '服务器错误，请稍后再试',
  502: '网关错误',
  503: '服务暂时不可用',
  504: '请求超时',
}

/**
 * 业务错误码映射
 */
export const BIZ_ERROR_CODE_MAP: Record<number, string> = {
  1001: '用户不存在',
  1002: '用户已被封禁',
  1003: '用户信息不完整',
  2001: '内容不存在',
  2002: '内容已被删除',
  2003: '内容审核中',
  3001: '操作过于频繁，请稍后再试',
  3002: '重复操作',
  4001: '定位权限未授权',
  4002: '定位服务不可用',
}

/**
 * API错误类
 */
export class ApiError extends Error {
  code: number
  bizCode?: number
  url: string
  method: string

  constructor(
    message: string,
    meta: {
      code: number
      bizCode?: number
      url: string
      method: string
    }
  ) {
    super(message)
    this.name = 'ApiError'
    this.code = meta.code
    this.bizCode = meta.bizCode
    this.url = meta.url
    this.method = meta.method
  }
}

/**
 * 获取错误信息
 */
export function getErrorMessage(error: any): string {
  if (error instanceof ApiError) {
    // 优先使用业务错误码
    if (error.bizCode && BIZ_ERROR_CODE_MAP[error.bizCode]) {
      return BIZ_ERROR_CODE_MAP[error.bizCode]
    }
    // 其次使用HTTP状态码
    if (ERROR_CODE_MAP[error.code]) {
      return ERROR_CODE_MAP[error.code]
    }
    // 最后使用错误消息
    return error.message || '请求失败'
  }

  if (error?.errMsg) {
    return error.errMsg
  }

  if (error?.message) {
    return error.message
  }

  return '未知错误'
}

/**
 * 显示错误提示
 */
export function showError(error: any, options?: { silent?: boolean }): void {
  const message = getErrorMessage(error)
  
  logger.error('Error occurred:', error)

  if (!options?.silent) {
    Taro.showToast({
      title: message,
      icon: 'none',
      duration: 2000,
    })
  }
}

/**
 * 处理网络错误
 */
export function handleNetworkError(error: any): void {
  if (error?.errMsg?.includes('timeout')) {
    Taro.showToast({
      title: '网络请求超时',
      icon: 'none',
    })
  } else if (error?.errMsg?.includes('fail')) {
    Taro.showToast({
      title: '网络连接失败',
      icon: 'none',
    })
  } else {
    showError(error)
  }
}
