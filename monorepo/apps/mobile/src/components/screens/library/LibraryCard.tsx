import { Star } from 'lucide-react-native'
import { StyleSheet, Text } from 'react-native'

import { colors, fontSize, fontWeight } from '@app/tokens'

import type { LibraryEntryResponse } from '@app/api'

import { PosterCard } from '@/components/elements'

interface Props {
  entry: LibraryEntryResponse
  width: number
}

export function LibraryCard({ entry, width }: Props) {
  return (
    <PosterCard
      title={entry.title}
      width={width}
      badge={
        !!entry.rating && (
          <>
            <Star
              size={12}
              color={colors.text.primary}
              fill={colors.text.primary}
            />
            <Text style={styles.rating}>{entry.rating}</Text>
          </>
        )
      }
    />
  )
}

const styles = StyleSheet.create({
  rating: {
    color: colors.text.primary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold
  }
})
