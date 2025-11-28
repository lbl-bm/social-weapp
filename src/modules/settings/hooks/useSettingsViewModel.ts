import { useCallback, useState } from 'react'
import Taro from '@tarojs/taro'
import { useUserStore } from '@/store/userStore'
import { fetchSettings, updateSettings } from '../services/SettingsService'
import { useEffect } from 'react'

export default function useSettingsViewModel() {
  const { state, actions } = useUserStore()

  const avatar = state.userInfo?.avatar || ''
  const nickname = state.userInfo?.nickname || '匿名用户'

  const [notifyLike, setNotifyLike] = useState(true)
  const [notifyComment, setNotifyComment] = useState(true)
  const [notifyFollow, setNotifyFollow] = useState(true)

  const [privacyFriendsOnly, setPrivacyFriendsOnly] = useState(false)
  const [privacyAnonymous, setPrivacyAnonymous] = useState(false)
  const [locationEnabled, setLocationEnabled] = useState(false)

  useEffect(() => {
    fetchSettings().then((s) => {
      setNotifyLike(!!s.notifyLike)
      setNotifyComment(!!s.notifyComment)
      setNotifyFollow(!!s.notifyFollow)
      setPrivacyFriendsOnly(!!s.privacyFriendsOnly)
      setPrivacyAnonymous(!!s.privacyAnonymous)
      setLocationEnabled(!!s.locationEnabled)
    })
  }, [])

  const handleSave = useCallback(() => {
    const payload = { notifyLike, notifyComment, notifyFollow, privacyFriendsOnly, privacyAnonymous, locationEnabled }
    updateSettings(payload).then(() => {
      Taro.showToast({ title: '设置已保存', icon: 'success' })
    }).catch(() => {
      Taro.showToast({ title: '保存失败', icon: 'none' })
    })
  }, [notifyLike, notifyComment, notifyFollow, privacyFriendsOnly, privacyAnonymous, locationEnabled])

  const handleToggleLocation = useCallback(async () => {
    if (locationEnabled) {
      setLocationEnabled(false)
      Taro.showToast({ title: '已关闭定位功能', icon: 'none' })
      return
    }
    try {
      await Taro.authorize({ scope: 'scope.userLocation' })
      setLocationEnabled(true)
      Taro.showToast({ title: '定位权限已开启', icon: 'success' })
    } catch {
      setLocationEnabled(false)
      Taro.showToast({ title: '请在系统设置中授权定位', icon: 'none' })
      Taro.openSetting()
    }
  }, [locationEnabled])

  const handleAbout = useCallback(() => {
    Taro.showToast({ title: '关于：心墙 weapp', icon: 'none' })
  }, [])

  const handleLogout = useCallback(() => {
    try { actions.logout() } catch {}
    Taro.reLaunch({ url: '/pages/login/index' })
  }, [actions])

  return {
    avatar,
    nickname,
    notifyLike,
    notifyComment,
    notifyFollow,
    privacyFriendsOnly,
    privacyAnonymous,
    setNotifyLike,
    setNotifyComment,
    setNotifyFollow,
    setPrivacyFriendsOnly,
    setPrivacyAnonymous,
    locationEnabled,
    handleToggleLocation,
    handleSave,
    handleAbout,
    handleLogout,
  }
}
