import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect'
import type { ReactNode } from 'react'
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native'

import { colors, radius, space } from '@app/tokens'

interface Props {
  children: ReactNode
  style?: StyleProp<ViewStyle>
}

export function GlassCard({ children, style }: Props) {
  if (isGlassEffectAPIAvailable()) {
    return (
      <GlassView
        glassEffectStyle='regular'
        style={[styles.root, style]}
      >
        {children}
      </GlassView>
    )
  }

  return <View style={[styles.root, styles.fallback, style]}>{children}</View>
}

const styles = StyleSheet.create({
  root: {
    padding: space[4],
    borderRadius: radius.lg,
    overflow: 'hidden'
  },
  fallback: {
    backgroundColor: colors.bg.card
  }
})
