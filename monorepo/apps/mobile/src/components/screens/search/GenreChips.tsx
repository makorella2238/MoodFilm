import { Pressable, StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, space } from '@app/tokens'

import type { GenreSlug } from '@app/api'

import { GlassBadge } from '@/components/ui'

interface Props {
  genres: { slug: GenreSlug; label: string }[]
  selected: GenreSlug[]
  onToggle: (genre: GenreSlug) => void
}

export function GenreChips({ genres, selected, onToggle }: Props) {
  return (
    <View style={styles.root}>
      {genres.map(({ slug, label }) => {
        const isSelected = selected.includes(slug)

        return (
          <Pressable
            key={slug}
            onPress={() => onToggle(slug)}
            accessibilityRole='checkbox'
            accessibilityState={{ checked: isSelected }}
          >
            <GlassBadge
              size='md'
              tintColor={isSelected ? colors.secondary : undefined}
            >
              <Text style={styles.label}>{label}</Text>
            </GlassBadge>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[2]
  },
  label: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium
  }
})
