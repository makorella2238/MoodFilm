import { FolderPlus, Share, Star } from 'lucide-react-native'
import { StyleSheet, View } from 'react-native'

import { REVIEW_RATING } from '@app/constants'

import { space } from '@app/tokens'

import { ActionButton } from '@/components/ui'

import { useLibraryStatus, useProtectedPush } from '@/hooks'

export function TitleActions({ titleKey }: { titleKey: string }) {
  const pushProtected = useProtectedPush()
  const { rating } = useLibraryStatus(titleKey)

  return (
    <View style={styles.actions}>
      <ActionButton
        icon={FolderPlus}
        label='Collection'
        onPress={() => pushProtected(`/add-to-collection/${titleKey}`)}
      />
      <ActionButton
        icon={Star}
        label={rating ? `${rating} / ${REVIEW_RATING.max}` : 'Rate'}
        onPress={() => pushProtected(`/review/${titleKey}`)}
        isActive={!!rating}
      />
      <ActionButton
        icon={Share}
        label='Share'
        onPress={() => pushProtected(`/share/${titleKey}`)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    marginTop: space[6]
  }
})
