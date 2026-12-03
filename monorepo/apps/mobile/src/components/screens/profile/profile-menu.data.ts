import { router } from 'expo-router'
import { Bell, CreditCard, Heart, Users } from 'lucide-react-native'

import { IS_BILLING_ENABLED } from '@app/constants'

const SUBSCRIPTION_ITEM = {
  icon: CreditCard,
  label: 'Subscription',
  value: 'Free',
  onPress: () => router.push('/plans')
}

export const PROFILE_MENU = [
  ...(IS_BILLING_ENABLED ? [SUBSCRIPTION_ITEM] : []),
  {
    icon: Heart,
    label: 'Watchlist',
    onPress: () => router.push('/(tabs)/library')
  },
  {
    icon: Users,
    label: 'Friends',
    onPress: () => {}
  },
  {
    icon: Bell,
    label: 'Notifications',
    onPress: () => {}
  }
]
