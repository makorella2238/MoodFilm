import type { LucideIcon } from 'lucide-react-native'
import { Pressable, StyleSheet } from 'react-native'

import { colors } from '@app/tokens'

import { GlassBadge } from './GlassBadge'

interface Props {
  icon: LucideIcon
  accessibilityLabel: string
  iconOffset?: number
  onPress: () => void
}

export function GlassIconButton({
  icon: Icon,
  accessibilityLabel,
  iconOffset,
  onPress
}: Props) {
  return (
    <GlassBadge size='lg'>
      <Pressable
        onPress={onPress}
        hitSlop={12}
        accessibilityRole='button'
        accessibilityLabel={accessibilityLabel}
        style={styles.press}
      >
        <Icon
          size={24}
          color={colors.text.primary}
          style={iconOffset ? { marginLeft: iconOffset } : undefined}
        />
      </Pressable>
    </GlassBadge>
  )
}

const styles = StyleSheet.create({
  press: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  }
})
