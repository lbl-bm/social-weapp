/**
 * 位置服务 - 处理地理位置相关业务逻辑
 */
import Taro from '@tarojs/taro'
import type { Location } from '../types'

/**
 * 请求定位授权并获取当前位置
 */
export async function requestLocation(): Promise<Location | null> {
  try {
    const setting = await Taro.getSetting()
    if (!setting.authSetting['scope.userLocation']) {
      await Taro.authorize({ scope: 'scope.userLocation' })
    }
    const loc = await Taro.getLocation({ type: 'gcj02' })
    return { latitude: loc.latitude, longitude: loc.longitude }
  } catch (err) {
    console.warn('定位授权或获取失败', err)
    try {
      await Taro.showToast({ title: '未获取定位', icon: 'none' })
    } catch {}
    return null
  }
}
