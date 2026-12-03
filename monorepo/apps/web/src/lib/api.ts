import { configureApi, refreshTokens } from '@app/api'

import { getAccessToken, setAccessToken } from './auth'

configureApi({
  baseUrl:
    typeof window === 'undefined' ? process.env.NEXT_PUBLIC_API_URL! : '/api',
  getToken: getAccessToken,
  onRefresh: async () => {
    try {
      const { data } = await refreshTokens()
      setAccessToken(data.accessToken)
      return true
    } catch {
      return false
    }
  },
  onUnauthorized: () => setAccessToken(null)
})
