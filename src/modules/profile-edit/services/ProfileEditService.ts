import type { ProfileFormData } from '../domain/ProfileEditDomain'
import { put } from '@/services/api'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function updateProfile(data: ProfileFormData): Promise<ProfileFormData> {
  if (process.env.NODE_ENV === 'production') {
    const response = await put<ProfileFormData>('/v1/user/me', data)
    return response
  }

  await delay(500)
  return data
}
