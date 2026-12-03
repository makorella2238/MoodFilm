import { Redirect, useIsFocused } from 'expo-router'

import { Screen } from '@/components/ui/Screen'

export function LoginRedirect() {
  const isFocused = useIsFocused()

  return isFocused ? <Redirect href='/login' /> : <Screen />
}
