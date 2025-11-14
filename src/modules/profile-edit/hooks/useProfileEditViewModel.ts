import { useCallback, useMemo, useState } from 'react'
import Taro from '@tarojs/taro'
import { useUserStore } from '@/store/userStore'
import { updateProfile } from '../services/ProfileEditService'
import { hasFormErrors, validateProfileForm } from '../domain/ProfileEditDomain'

const MAX_INTRO_LENGTH = 120

export default function useProfileEditViewModel() {
  const { state, actions } = useUserStore()
  const [avatar, setAvatar] = useState(state.userInfo?.avatar || '')
  const [nickname, setNickname] = useState(state.userInfo?.nickname || '')
  const [city, setCity] = useState(state.userInfo?.city || '')
  const [intro, setIntro] = useState(state.userInfo?.bio || state.userInfo?.intro || '')
  const [age, setAge] = useState<string>(state.userInfo?.age ? String(state.userInfo.age) : '')
  const [loading, setLoading] = useState(false)

  const introLength = useMemo(() => intro.trim().length, [intro])

  const handleChooseAvatar = useCallback(async () => {
    try {
      const res = await Taro.chooseImage({ count: 1, sizeType: ['compressed'], sourceType: ['album', 'camera'] })
      if (res.tempFilePaths?.[0]) {
        setAvatar(res.tempFilePaths[0])
      }
    } catch (error: any) {
      if (error?.errMsg?.includes('cancel')) {
        return
      }
      Taro.showToast({ title: '头像选择失败', icon: 'none' })
    }
  }, [])

  const handleNicknameChange = useCallback((value: string) => {
    setNickname(value)
  }, [])

  const handleCityChange = useCallback((value: string) => {
    setCity(value)
  }, [])

  const handleSelectCity = useCallback(async () => {
    try {
      const res = await Taro.chooseLocation()
      const value = res.city || res.address || ''
      if (value) {
        setCity(value)
      }
    } catch (error: any) {
      if (error?.errMsg?.includes('cancel')) {
        return
      }
      Taro.showToast({ title: '城市选择失败', icon: 'none' })
    }
  }, [])

  const handleIntroChange = useCallback((value: string) => {
    if (value.length > MAX_INTRO_LENGTH) {
      setIntro(value.slice(0, MAX_INTRO_LENGTH))
      return
    }
    setIntro(value)
  }, [])

  const handleAgeChange = useCallback((value: string) => {
    const onlyDigits = value.replace(/\D/g, '')
    setAge(onlyDigits)
  }, [])

  const handleSubmit = useCallback(async () => {
    if (loading) {
      return
    }

    const formData = {
      avatar,
      nickname,
      city,
      intro,
      age: age ? parseInt(age, 10) : undefined,
    }
    const errors = validateProfileForm(formData)

    if (hasFormErrors(errors)) {
      const firstError = Object.values(errors).find(Boolean) as string
      if (firstError) {
        Taro.showToast({ title: firstError, icon: 'none' })
      }
      return
    }

    try {
      setLoading(true)
      const result = await updateProfile(formData)
      actions.updateUserInfo({
        avatar: result.avatar,
        nickname: result.nickname,
        city: result.city,
        bio: result.intro,
        intro: result.intro,
        age: result.age as any,
      })
      Taro.showToast({ title: '保存成功', icon: 'success' })
      setTimeout(() => {
        Taro.navigateBack()
      }, 500)
    } catch (error: any) {
      const message = error?.message || '保存失败，请稍后再试'
      Taro.showToast({ title: message, icon: 'none' })
    } finally {
      setLoading(false)
    }
  }, [actions, avatar, city, intro, loading, nickname])

  return {
    avatar,
    nickname,
    city,
    age,
    intro,
    introLength,
    loading,
    handleChooseAvatar,
    handleNicknameChange,
    handleCityChange,
    handleSelectCity,
    handleAgeChange,
    handleIntroChange,
    handleSubmit,
  }
}
