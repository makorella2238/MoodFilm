import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import { colors, fontSize, space } from '@app/tokens'

import { getReleaseYear } from '@app/utils'

import { useTitle } from '@app/api'

import { Input, ScreenTitle, SheetFooter } from '@/components/ui'

import { SectionCarousel } from '@/components/elements'
import { FriendAvatar, SHARE_FRIENDS } from '@/components/screens/detail'

export default function ShareSheet() {
  const { key } = useLocalSearchParams<{ key: string }>()
  const { data } = useTitle(key)
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const title = data?.status === 200 ? data.data : null
  const heading = [title?.name, getReleaseYear(title?.releaseDate ?? null)]
    .filter(Boolean)
    .join(' ')

  const toggleFriend = (id: string) => {
    setSelectedIds(ids =>
      ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]
    )
  }

  const recipients = SHARE_FRIENDS.filter(friend =>
    selectedIds.includes(friend.id)
  )
    .map(friend => friend.name)
    .join(', ')

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.root}
      keyboardShouldPersistTaps='handled'
      showsVerticalScrollIndicator={false}
    >
      <SafeAreaView edges={['left', 'right']}>
        <View style={styles.inset}>
          <ScreenTitle>Share with friends</ScreenTitle>
          <View style={styles.divider} />
        </View>

        <SectionCarousel title={heading}>
          {SHARE_FRIENDS.map(friend => (
            <FriendAvatar
              key={friend.id}
              name={friend.name}
              avatarUrl={friend.avatarUrl}
              isSelected={selectedIds.includes(friend.id)}
              onPress={() => toggleFriend(friend.id)}
            />
          ))}
        </SectionCarousel>

        <View style={[styles.inset, styles.form]}>
          <Text style={styles.to}>To: {recipients || 'Choose friends'}</Text>

          <Input
            placeholder='Check this out!'
            multiline
          />

          <SheetFooter
            submitLabel='Send'
            onSubmit={() => router.back()}
            onCancel={() => router.back()}
          />
        </View>
      </SafeAreaView>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1
  },
  root: {
    flexGrow: 1,
    paddingTop: space[6],
    paddingBottom: space[8]
  },
  inset: {
    paddingHorizontal: space['layout-horizontal']
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border
  },
  form: {
    gap: space[4]
  },
  to: {
    color: colors.text.muted,
    fontSize: fontSize.sm
  }
})
