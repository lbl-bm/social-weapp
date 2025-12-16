// 全局API服务配置
import Taro from '@tarojs/taro'
import { API_BASE_URL, REQUEST_TIMEOUT } from '@/config'
import { store } from '@/store'
import { logout } from '@/store/slices/userSlice'

// API基础URL
export { API_BASE_URL, REQUEST_TIMEOUT }

type RequestOptions = {
  headers?: Record<string, string>
  silent?: boolean
  toast?: boolean
  skipAuthRedirect?: boolean
  raw?: boolean
}

class ApiError extends Error {
  statusCode?: number
  bizCode?: number | string
  url: string
  method: string
  payload?: unknown
  constructor(message: string, meta: { url: string; method: string; statusCode?: number; bizCode?: number | string; payload?: unknown }) {
    super(message)
    this.name = 'ApiError'
    this.url = meta.url
    this.method = meta.method
    this.statusCode = meta.statusCode
    this.bizCode = meta.bizCode
    this.payload = meta.payload
  }
}

let handling401 = false

function reportError(err: unknown, meta: { url: string; method: string; statusCode?: number; bizCode?: number | string }) {
  try {
    console.error('[api]', { err, ...meta })
  } catch {}
}

function showErrorToast(message: string) {
  try {
    Taro.showToast({ title: message, icon: 'none' })
  } catch {}
}

function handle401Once(opts?: RequestOptions) {
  if (opts?.skipAuthRedirect) return
  if (handling401) return
  handling401 = true
  try {
    store.dispatch(logout())
  } catch {}
  try {
    Taro.reLaunch({ url: '/pages/login/index' })
  } catch {}
  setTimeout(() => {
    handling401 = false
  }, 800)
}

function normalizeMessage(data: any, fallback: string) {
  const msg = data?.message ?? data?.msg ?? data?.error ?? data?.errMsg
  if (typeof msg === 'string' && msg.trim()) return msg
  return fallback
}

function parseBizResponse<T>(data: any): { ok: true; value: T } | { ok: false; bizCode?: number | string; message: string } {
  if (!data || typeof data !== 'object') return { ok: true, value: data as T }

  const hasCode = Object.prototype.hasOwnProperty.call(data, 'code')
  const hasErrno = Object.prototype.hasOwnProperty.call(data, 'errno')
  const hasSuccess = Object.prototype.hasOwnProperty.call(data, 'success')
  const hasStatus = Object.prototype.hasOwnProperty.call(data, 'status')
  const hasData = Object.prototype.hasOwnProperty.call(data, 'data')
  const hasResult = Object.prototype.hasOwnProperty.call(data, 'result')

  if (!(hasCode || hasErrno || hasSuccess || hasStatus) || (!hasData && !hasResult)) {
    return { ok: true, value: data as T }
  }

  const success = typeof data.success === 'boolean' ? data.success : undefined
  const bizCode = (hasErrno ? data.errno : hasCode ? data.code : hasStatus ? data.status : undefined) as any

  const okBySuccess = success === undefined ? undefined : success === true
  const okByCode = bizCode === undefined ? undefined : bizCode === 0 || bizCode === '0'
  const ok = okBySuccess ?? okByCode ?? true
  if (!ok) {
    return { ok: false, bizCode, message: normalizeMessage(data, '请求失败') }
  }

  const value = (hasData ? data.data : hasResult ? data.result : data) as T
  return { ok: true, value }
}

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
  options: RequestInit = {},
  requestOptions?: RequestOptions
): Promise<T> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      const err = new ApiError('请求超时', { url, method: (options.method as any) || 'GET' })
      if (!requestOptions?.silent && requestOptions?.toast !== false) {
        showErrorToast(err.message)
      }
      reportError(err, { url, method: (options.method as any) || 'GET' })
      reject(err)
    }, REQUEST_TIMEOUT)

    Taro.request({
      url: `${API_BASE_URL}${url}`,
      method: (options.method as any) || 'GET',
      data: options.body ? JSON.parse(options.body as string) : undefined,
      header: getHeaders({
        ...(options.headers as Record<string, string>),
        ...(requestOptions?.headers || {}),
      }),
      success: (res) => {
        clearTimeout(timeoutId)
        const method = (options.method as any) || 'GET'
        const statusCode = res.statusCode

        if (statusCode === 401) {
          handle401Once(requestOptions)
          const err = new ApiError('登录已过期，请重新登录', { url, method, statusCode })
          if (!requestOptions?.silent && requestOptions?.toast !== false) {
            showErrorToast(err.message)
          }
          reportError(err, { url, method, statusCode })
          reject(err)
          return
        }

        if (statusCode < 200 || statusCode >= 300) {
          const err = new ApiError(`HTTP error! status: ${statusCode}`, { url, method, statusCode, payload: res.data })
          if (!requestOptions?.silent && requestOptions?.toast !== false) {
            showErrorToast(err.message)
          }
          reportError(err, { url, method, statusCode })
          reject(err)
          return
        }

        if (requestOptions?.raw) {
          resolve(res.data as T)
          return
        }

        const parsed = parseBizResponse<T>(res.data)
        if (!parsed.ok) {
          if (parsed.bizCode === 401 || parsed.bizCode === '401') {
            handle401Once(requestOptions)
          }
          const err = new ApiError(parsed.message, { url, method, statusCode, bizCode: parsed.bizCode, payload: res.data })
          if (!requestOptions?.silent && requestOptions?.toast !== false) {
            showErrorToast(err.message)
          }
          reportError(err, { url, method, statusCode, bizCode: parsed.bizCode })
          reject(err)
          return
        }

        resolve(parsed.value)
      },
      fail: (err) => {
        clearTimeout(timeoutId)
        const method = (options.method as any) || 'GET'
        const apiErr = new ApiError(err.errMsg || '请求失败', { url, method })
        if (!requestOptions?.silent && requestOptions?.toast !== false) {
          showErrorToast(apiErr.message)
        }
        reportError(apiErr, { url, method })
        reject(apiErr)
      },
    })
  })
}

function buildQuery(params?: Record<string, any>): string {
  if (!params) return ''
  const entries: string[] = []
  Object.keys(params).forEach((k) => {
    const v = (params as any)[k]
    if (v === undefined || v === null) return
    if (Array.isArray(v)) {
      v.forEach((x) => {
        if (x === undefined || x === null) return
        entries.push(`${encodeURIComponent(k)}=${encodeURIComponent(String(x))}`)
      })
      return
    }
    entries.push(`${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
  })
  return entries.length ? `?${entries.join('&')}` : ''
}

// GET请求封装
export function get<T = any>(url: string, params?: Record<string, any>, options?: RequestOptions): Promise<T> {
  const queryString = buildQuery(params)

  return request<T>(url + queryString, {
    method: 'GET',
  }, options)
}

// POST请求封装
export function post<T = any>(url: string, data?: any, options?: RequestOptions): Promise<T> {
  return request<T>(url, {
    method: 'POST',
    body: JSON.stringify(data),
  }, options)
}

// PUT请求封装
export function put<T = any>(url: string, data?: any, options?: RequestOptions): Promise<T> {
  return request<T>(url, {
    method: 'PUT',
    body: JSON.stringify(data),
  }, options)
}

// DELETE请求封装
export function del<T = any>(url: string, options?: RequestOptions): Promise<T> {
  return request<T>(url, {
    method: 'DELETE',
  }, options)
}