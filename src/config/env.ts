const processEnv: any =
  typeof globalThis === 'undefined' ? undefined : (globalThis as any).process?.env

export const NODE_ENV = processEnv?.NODE_ENV || 'development'
export const TARO_ENV = processEnv?.TARO_ENV || ''
