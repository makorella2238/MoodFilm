let accessToken: string | null = null

export const getAccessToken = async () => {
  return accessToken
}

export const setAccessToken = (token: string | null) => {
  accessToken = token
}

export const getSafeRedirect = (value: string | null) =>
  value?.startsWith('/') && !value.startsWith('//') ? value : '/'
