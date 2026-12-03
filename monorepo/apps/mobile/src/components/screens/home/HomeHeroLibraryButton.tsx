import * as Haptics from 'expo-haptics'
import { router } from 'expo-router'
import { Check, Loader, Plus } from 'lucide-react-native'

import { GlassIconButton } from '@/components/ui/GlassIconButton'

import { useLibraryStatus } from '@/hooks'

interface Props {
  titleKey: string
}

export function HomeHeroLibraryButton({ titleKey }: Props) {
  const {
    isAuthorized,
    status,
    setStatus,
    removeFromLibrary,
    isRemovePending
  } = useLibraryStatus(titleKey)

  const onPress = () => {
    if (!isAuthorized) {
      router.push('/login')
      return
    }

    if (!status) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      setStatus('PLANNED')
      return
    }

    if (status === 'PLANNED') {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
      removeFromLibrary()
    }
  }

  return (
    <GlassIconButton
      icon={isRemovePending ? Loader : status ? Check : Plus}
      accessibilityLabel={status ? 'Remove from library' : 'Add to library'}
      onPress={onPress}
    />
  )
}
