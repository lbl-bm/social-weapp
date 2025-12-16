import { NODE_ENV } from './env'

export const API_BASE_URL =
  NODE_ENV === 'production' ? 'https://api.heartwall.com' : 'http://localhost:3000/api'

export const REQUEST_TIMEOUT = 10000
