// 全局API服务配置
import Taro from '@tarojs/taro'

// API基础URL
export const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api.heartwall.com'
  : 'http://localhost:3000/api'

// 请求超时时间（毫秒）
export const REQUEST_TIMEOUT = 10000

// 获取请求头（包含token）
function getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...customHeaders,
  }

  // 从本地存储获取token并添加到请求头
  try {
    const token = Taro.getStorageSync('token')
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }
  } catch (error) {
    console.warn('获取token失败:', error)
  }

  return headers
}

// 基础请求方法
export async function request<T = any>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: getHeaders(options.headers as Record<string, string>),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error: any) {
    clearTimeout(timeoutId)
    
    if (error.name === 'AbortError') {
      throw new Error('请求超时')
    }
    
    throw error
  }
}

// GET请求封装
export function get<T = any>(url: string, params?: Record<string, any>): Promise<T> {
  const queryString = params 
    ? '?' + new URLSearchParams(params).toString()
    : ''
  
  return request<T>(url + queryString, {
    method: 'GET',
  })
}

// POST请求封装
export function post<T = any>(url: string, data?: any): Promise<T> {
  return request<T>(url, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// PUT请求封装
export function put<T = any>(url: string, data?: any): Promise<T> {
  return request<T>(url, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

// DELETE请求封装
export function del<T = any>(url: string): Promise<T> {
  return request<T>(url, {
    method: 'DELETE',
  })
}