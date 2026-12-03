import { Sparkles } from 'lucide-react-native'
import { StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, radius, space } from '@app/tokens'

import { GlassCard } from '@/components/ui'

const SKELETON_WIDTHS = ['100%', '92%', '64%'] as const

interface Props {
  title: string
  text: string | null
  isLoading: boolean
}

// TODO: Need the visual improvement
export function AiTextCard({ title, text, isLoading }: Props) {
  return (
    <GlassCard style={styles.root}>
      <View style={styles.header}>
        <Sparkles
          size={16}
          color={colors.text.primary}
        />
        <Text style={styles.label}>{title}</Text>
      </View>

      {isLoading ? (
        SKELETON_WIDTHS.map(width => (
          <View
            key={width}
            style={[styles.skeleton, { width }]}
          />
        ))
      ) : (
        <Text style={styles.text}>{text}</Text>
      )}
    </GlassCard>
  )
}

const styles = StyleSheet.create({
  root: { gap: space[2], marginTop: space[4] },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[2]
  },
  label: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold
  },
  text: {
    color: colors.text['little-muted'],
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5
  },
  skeleton: {
    height: fontSize.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.bg.card
  }
})
