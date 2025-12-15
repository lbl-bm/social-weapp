// 登录页面的 ViewModel：负责登录逻辑和状态管理
import { useState, useCallback, useRef } from 'react'
import Taro from '@tarojs/taro'
import { loginWithWechat } from '../services/AuthService'
import type { LoginParams } from '../types'
import { useAppDispatch } from '@/store/hooks'
import { login } from '@/store/slices/userSlice'

export default function useLoginViewModel() {
  const dispatch = useAppDispatch()
  const [loading, setLoading] = useState(false)
  const loadingRef = useRef(false)

  // 处理微信登录
  const handleWechatLogin = useCallback(() => {
    // 防止重复点击
    if (loadingRef.current) return
    loadingRef.current = true

    // 立即调用 getUserProfile，确保在用户点击事件的同步上下文中
    // 注意：不能使用 async/await 包装，必须直接调用
    Taro.getUserProfile({
      desc: '用于完善用户资料',
      success: async (profileRes: any) => {
        const userInfo = {
          nickName: profileRes.userInfo.nickName,
          avatarUrl: profileRes.userInfo.avatarUrl
        }

        try {
          setLoading(true)

          // 获取微信登录code
          const loginRes = await Taro.login()
          if (!loginRes.code) {
            throw new Error('获取微信登录code失败')
          }

          // 调用登录API
          const params: LoginParams = {
            code: loginRes.code,
            userInfo
          }

          const response = await loginWithWechat(params)

          // 保存登录状态
          dispatch(login({ userInfo: response.userInfo, token: response.token }))

          // 登录成功提示
          Taro.showToast({
            title: '登录成功',
            icon: 'success',
            duration: 1500
          })

          // 延迟跳转，让用户看到成功提示
          setTimeout(() => {
            // 跳转到首页
            Taro.reLaunch({
              url: '/pages/discover/index'
            })
          }, 1500)
        } catch (error: any) {
          console.error('登录失败:', error)
          
          // 错误提示
          const errorMsg = error?.message || '登录失败，请重试'
          Taro.showToast({
            title: errorMsg,
            icon: 'none',
            duration: 2000
          })
        } finally {
          loadingRef.current = false
          setLoading(false)
        }
      },
      fail: (err: any) => {
        loadingRef.current = false
        // 用户拒绝授权
        if (err.errMsg?.includes('getUserProfile:fail auth deny') || 
            err.errMsg?.includes('getUserProfile:fail')) {
          Taro.showToast({
            title: '需要授权才能使用',
            icon: 'none',
            duration: 2000
          })
        } else {
          Taro.showToast({
            title: '获取用户信息失败',
            icon: 'none',
            duration: 2000
          })
        }
      }
    })

  }, [dispatch])

  return {
    loading,
    handleWechatLogin
  }
}
