/**
 * 抽屉服务 - 处理抽屉状态计算逻辑
 */
import type { DrawerState } from '../types'

/**
 * 计算下一个向上状态
 */
export function getNextStateUp(current: DrawerState): DrawerState {
  return current === 'half' ? 'full' : 'full'
}

/**
 * 计算下一个向下状态
 */
export function getNextStateDown(current: DrawerState): DrawerState {
  return current === 'full' ? 'half' : 'half'
}

/**
 * 计算遮罩透明度
 */
export function calculateMaskOpacity(animOpen: boolean, state: DrawerState): number {
  if (!animOpen) return 0
  return state === 'full' ? 0.4 : 0.3
}

/**
 * 获取持续时间选项
 */
export function getDurationOptions(): string[] {
  return ['24小时', '3天', '7天', '14天']
}

/**
 * 获取持续时间小时数映射
 */
export function getDurationHoursMap(): number[] {
  return [24, 72, 168, 336]
}
