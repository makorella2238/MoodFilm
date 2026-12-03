import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import type { ReactNode } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated'

import { colors, space } from '@app/tokens'

import type { DiscoverItemResponse } from '@app/api'

import { GlassBadge } from '@/components/ui'

import { CARD_CONFIG } from './config'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

interface Props {
  title: Pick<DiscoverItemResponse, 'coverUrl' | 'type'>
  onPress: () => void
  badge?: ReactNode
  width?: number
}

export function TitleCard({ title, onPress, badge, width = 114 }: Props) {
  const config = CARD_CONFIG[title.type]

  const scale = useSharedValue(1)

  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }))

  const handlePressIn = () => {
    scale.set(withSpring(0.95))
  }

  const handlePressOut = () => {
    scale.set(withSpring(1))
  }

  return (
    <View
      style={{
        width,
        height: width * 1.5
      }}
    >
      {config.stacked && (
        <>
          <View
            style={[
              styles.stack,
              {
                borderRadius: config.radius,
                top: -6,
                left: 8,
                right: 8,
                opacity: 0.25
              }
            ]}
          />
          <View
            style={[
              styles.stack,
              {
                borderRadius: config.radius,
                top: -3,
                left: 4,
                right: 4,
                opacity: 0.45
              }
            ]}
          />
        </>
      )}

      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.card,
          animated,
          {
            borderRadius: config.radius,
            borderWidth: config.glow ? 1 : 0,
            borderColor: config.glow ?? 'transparent'
          }
        ]}
      >
        <Image
          source={title.coverUrl}
          style={StyleSheet.absoluteFill}
          contentFit='cover'
          transition={200}
        />

        {config.spine && (
          <>
            <LinearGradient
              colors={[
                'rgba(0,0,0,0.65)',
                'rgba(255,255,255,0.12)',
                'transparent'
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.spine}
            />
            <View style={styles.pages} />
          </>
        )}

        <View style={[styles.badge, styles.badgeLeft]}>
          <GlassBadge>
            <config.icon
              size={13}
              color={colors.text.primary}
              strokeWidth={2.2}
            />
          </GlassBadge>
        </View>

        {!!badge && (
          <View style={[styles.badge, styles.badgeRight]}>
            <GlassBadge>{badge}</GlassBadge>
          </View>
        )}
      </AnimatedPressable>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: colors.bg.card
  },
  stack: {
    position: 'absolute',
    height: '100%',
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.border
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 10
  },
  pages: {
    position: 'absolute',
    right: 0,
    top: 4,
    bottom: 4,
    width: 2,
    backgroundColor: 'rgba(255,255,255,0.18)'
  },
  badge: {
    position: 'absolute',
    bottom: space[2]
  },
  badgeLeft: { left: space[2] },
  badgeRight: { right: space[2] }
})
