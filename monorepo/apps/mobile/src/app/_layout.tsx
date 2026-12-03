import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DarkTheme, ThemeProvider } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { HomeSplashGate } from '@/components/navigation/HomeSplashGate'
import { RootNavigator } from '@/components/navigation/RootNavigator'

import '@/lib/api'

import { OnboardingProvider } from '@/providers/OnboardingProvider'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 60_000 // 1 minute
    }
  }
})

export const unstable_settings = {
  anchor: '(tabs)'
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <ThemeProvider value={DarkTheme}>
          <StatusBar style='light' />
          <OnboardingProvider>
            <RootNavigator />
            <HomeSplashGate />
          </OnboardingProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  )
}
