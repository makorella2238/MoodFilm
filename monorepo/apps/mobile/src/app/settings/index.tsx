import { router } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import { Text } from 'react-native'

import { FloatingButton } from '@/components/ui/FloatingButton'
import { Screen } from '@/components/ui/Screen'

export default function Settings() {
  return (
    <Screen>
      <FloatingButton
        onPress={() => {
          router.back()
        }}
        side='left'
        icon={ChevronLeft}
        iconOffset={-2}
        accessibilityLabel='Go back'
      />
      <Text>Settings</Text>
    </Screen>
  )
}
