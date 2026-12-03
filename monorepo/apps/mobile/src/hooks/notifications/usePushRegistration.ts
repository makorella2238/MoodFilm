import { PushTokenDtoPlatform, useRegisterPushToken } from '@app/api'
import { useEffect } from 'react'
import { Platform } from 'react-native'

import { getPushToken } from '@/lib/notifications.lib'

import { useAuth } from '../useAuth'

export function usePushRegistration() {
  const { isAuthorized } = useAuth()
  const { mutate: registerToken } = useRegisterPushToken()

  useEffect(() => {
    if (!isAuthorized) return

    let isActive = true

    getPushToken().then(token => {
      if (!token || !isActive) return

      registerToken({
        data: {
          token,
          platform:
            Platform.OS === 'ios'
              ? PushTokenDtoPlatform.IOS
              : PushTokenDtoPlatform.ANDROID
        }
      })
    })

    return () => {
      isActive = false
    }
  }, [isAuthorized, registerToken])
}
