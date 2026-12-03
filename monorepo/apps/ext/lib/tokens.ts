import { ACCESS_TOKEN, REFRESH_TOKEN } from '@app/constants'

const read = async (key: string) =>
  ((await browser.storage.local.get(key))[key] as string | undefined) ?? null

export const getAccessToken = () => read(ACCESS_TOKEN)
export const getRefreshToken = () => read(REFRESH_TOKEN)

export const saveTokens = (access: string, refresh: string) =>
  browser.storage.local.set({
    [ACCESS_TOKEN]: access,
    [REFRESH_TOKEN]: refresh
  })

export const clearTokens = () =>
  browser.storage.local.remove([ACCESS_TOKEN, REFRESH_TOKEN])
