import { Stack } from 'expo-router'

import { IS_BILLING_ENABLED } from '@app/constants'

import { colors } from '@app/tokens'

import { useNotificationTapRouting, usePushRegistration } from '@/hooks'
import { useOnboarding } from '@/providers/OnboardingProvider'

const SHEET_OPTIONS = {
  presentation: 'formSheet' as const,
  sheetAllowedDetents: [0.6],
  sheetGrabberVisible: true,
  contentStyle: { backgroundColor: colors.bg.base }
}

export function RootNavigator() {
  const { isCompleted: isOnboardingCompleted } = useOnboarding()

  usePushRegistration()
  useNotificationTapRouting()

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected
        guard={isOnboardingCompleted}
        redirectTo='/onboarding'
      >
        <Stack.Screen name='(tabs)' />
        <Stack.Screen name='collections' />
        <Stack.Screen name='collections/[id]' />
        <Stack.Protected guard={IS_BILLING_ENABLED}>
          <Stack.Screen
            name='plans'
            options={{ presentation: 'fullScreenModal' }}
          />
        </Stack.Protected>
        <Stack.Screen
          name='notifications'
          options={{ ...SHEET_OPTIONS, sheetAllowedDetents: [1] }}
        />
      </Stack.Protected>

      <Stack.Protected
        guard={!isOnboardingCompleted}
        redirectTo='/'
      >
        <Stack.Screen name='onboarding' />
      </Stack.Protected>

      {/* <Stack.Screen name='(auth)' /> */}

      <Stack.Screen
        name='share/[key]'
        options={SHEET_OPTIONS}
      />
      <Stack.Screen
        name='review/[key]'
        options={SHEET_OPTIONS}
      />
      <Stack.Screen
        name='collection-create'
        options={SHEET_OPTIONS}
      />
      <Stack.Screen
        name='add-to-collection/[key]'
        options={SHEET_OPTIONS}
      />
      <Stack.Screen
        name='search-filters'
        options={{ ...SHEET_OPTIONS, sheetAllowedDetents: [1] }}
      />
    </Stack>
  )
}
