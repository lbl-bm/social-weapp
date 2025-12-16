import Taro from '@tarojs/taro'
import { NODE_ENV } from './env'

const processEnv: any =
  typeof globalThis === 'undefined' ? undefined : (globalThis as any).process?.env

function parseBool(value: unknown): boolean | undefined {
  if (typeof value === 'boolean') return value
  if (typeof value !== 'string') return undefined
  const v = value.trim().toLowerCase()
  if (['1', 'true', 'yes', 'y', 'on'].includes(v)) return true
  if (['0', 'false', 'no', 'n', 'off'].includes(v)) return false
  return undefined
}

function readStorageFlag(key: string): boolean | undefined {
  try {
    const v = Taro.getStorageSync(key)
    return parseBool(v)
  } catch {
    return undefined
  }
}

function readEnvFlag(key: string): boolean | undefined {
  const v = processEnv?.[key]
  return parseBool(v)
}

export const USE_MOCK: boolean =
  readStorageFlag('USE_MOCK') ?? readEnvFlag('USE_MOCK') ?? (NODE_ENV !== 'production')
