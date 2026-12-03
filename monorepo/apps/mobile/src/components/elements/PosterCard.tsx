import { router } from 'expo-router'
import type { ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, space } from '@app/tokens'

import type { DiscoverItemResponse } from '@app/api'

import { TitleCard } from './title-card/TitleCard'

interface Props {
  title: Pick<DiscoverItemResponse, 'name' | 'coverUrl' | 'type'> & {
    key: string | null
  }
  width: number
  badge?: ReactNode
}

export function PosterCard({ title, width, badge }: Props) {
  const openTitle = () => {
    if (title.key) router.push(`/title/${title.key}`)
  }

  return (
    <View style={[styles.root, { width }]}>
      <TitleCard
        title={title}
        width={width}
        badge={badge}
        onPress={openTitle}
      />

      <Text
        style={styles.name}
        numberOfLines={1}
      >
        {title.name}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  root: { gap: space[2] },
  name: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium
  }
})
