import type { ReactNode } from 'react'
import { StyleSheet, View, type ViewStyle } from 'react-native'

interface Props {
  children: ReactNode
  maxWidth?: number
  style?: ViewStyle
}

export function AdaptiveContainer({ children, maxWidth = 440, style }: Props) {
  return <View style={[styles.root, { maxWidth }, style]}>{children}</View>
}

const styles = StyleSheet.create({
  root: {
    width: '100%',
    alignSelf: 'center',
    flexGrow: 1
  }
})
