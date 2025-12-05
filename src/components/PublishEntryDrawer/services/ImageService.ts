/**
 * 图片服务 - 处理图片选择相关业务逻辑
 */
import Taro from '@tarojs/taro'

/**
 * 选择图片
 */
export async function chooseImage(): Promise<string | null> {
  try {
    const res = await Taro.chooseImage({ 
      count: 1, 
      sizeType: ['compressed'], 
      sourceType: ['album', 'camera'] 
    })
    return (res.tempFilePaths && res.tempFilePaths[0]) || null
  } catch (err) {
    console.warn('选择图片失败', err)
    try {
      await Taro.showToast({ title: '选择图片失败', icon: 'none' })
    } catch {}
    return null
  }
}
