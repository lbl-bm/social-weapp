export const API_BASE_URL =
  process.env.NODE_ENV === 'production' ? 'https://api.heartwall.com' : 'http://localhost:3000/api'

export const REQUEST_TIMEOUT = 10000
