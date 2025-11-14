export interface ProfileFormData {
  avatar: string
  nickname: string
  city: string
  intro: string
  age?: number
}

export interface ProfileFormErrors {
  avatar?: string
  nickname?: string
  city?: string
  intro?: string
  age?: string
}

export function validateProfileForm(data: ProfileFormData): ProfileFormErrors {
  const errors: ProfileFormErrors = {}

  if (!data.avatar) {
    errors.avatar = '请上传头像'
  }

  const nickname = data.nickname.trim()
  if (!nickname) {
    errors.nickname = '请填写昵称'
  } else if (nickname.length < 2 || nickname.length > 20) {
    errors.nickname = '昵称需为2-20个字符'
  }

  if (!data.city.trim()) {
    errors.city = '请填写城市'
  }

  if (data.intro.trim().length > 120) {
    errors.intro = '简介不超过120个字符'
  }

  return errors
}

export function hasFormErrors(errors: ProfileFormErrors): boolean {
  return Object.values(errors).some(Boolean)
}
