/**
 * 日志工具
 */

import { NODE_ENV } from '@/config'

type LogLevel = 'log' | 'info' | 'warn' | 'error'

class Logger {
  private enabled: boolean

  constructor() {
    this.enabled = NODE_ENV !== 'production'
  }

  private formatMessage(level: LogLevel, message: string, ...args: any[]): void {
    if (!this.enabled) return

    const timestamp = new Date().toISOString()
    const prefix = `[${timestamp}] [${level.toUpperCase()}]`

    switch (level) {
      case 'error':
        console.error(prefix, message, ...args)
        break
      case 'warn':
        console.warn(prefix, message, ...args)
        break
      case 'info':
        console.info(prefix, message, ...args)
        break
      default:
        console.log(prefix, message, ...args)
    }
  }

  log(message: string, ...args: any[]): void {
    this.formatMessage('log', message, ...args)
  }

  info(message: string, ...args: any[]): void {
    this.formatMessage('info', message, ...args)
  }

  warn(message: string, ...args: any[]): void {
    this.formatMessage('warn', message, ...args)
  }

  error(message: string, ...args: any[]): void {
    this.formatMessage('error', message, ...args)
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled
  }
}

export const logger = new Logger()
