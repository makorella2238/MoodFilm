import { useTrendingTitles } from '@app/api'

import { HomeSplash } from '@/components/screens/home/HomeSplash'

import { useOnboarding } from '@/providers/OnboardingProvider'

export function HomeSplashGate() {
  const { isCompleted } = useOnboarding()
  const { isPending } = useTrendingTitles({ take: 20 })

  if (!isCompleted || !isPending) return null

  return <HomeSplash />
}
