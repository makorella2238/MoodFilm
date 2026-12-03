import { GlassView, isGlassEffectAPIAvailable } from 'expo-glass-effect'
import type { ReactNode } from 'react'
import type { StyleProp, ViewStyle } from 'react-native'
import { StyleSheet, View } from 'react-native'

import { radius, space } from '@app/tokens'

interface Props {
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
  tintColor?: string
  glassEffectStyle?: 'regular' | 'clear'
  style?: StyleProp<ViewStyle>
}

const FALLBACK_COLOR = 'rgba(0,0,0,0.45)'

export function GlassBadge({
  children,
  size = 'sm',
  tintColor,
  glassEffectStyle,
  style: propStyle
}: Props) {
  const style = [
    styles.root,
    size === 'md' ? styles.md : size === 'lg' ? styles.lg : styles.sm
  ]

  if (isGlassEffectAPIAvailable()) {
    return (
      <GlassView
        style={[style, propStyle]}
        glassEffectStyle={glassEffectStyle ?? (tintColor ? 'regular' : 'clear')}
        tintColor={tintColor}
        isInteractive
      >
        {children}
      </GlassView>
    )
  }

  return (
    <View
      style={[
        style,
        { backgroundColor: tintColor ?? FALLBACK_COLOR },
        propStyle
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    overflow: 'hidden'
  },
  sm: {
    height: 26,
    minWidth: 26,
    gap: space[1],
    paddingHorizontal: space[1]
  },
  md: {
    height: 36,
    gap: space[2],
    paddingHorizontal: space[4]
  },
  lg: {
    height: 40,
    width: 40
  }
})
