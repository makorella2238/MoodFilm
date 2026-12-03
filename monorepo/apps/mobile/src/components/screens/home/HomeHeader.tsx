import { Bell } from 'lucide-react-native'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import type { SharedValue } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { APP_NAME } from '@app/constants'

import { colors, fontSize, fontWeight, radius, space } from '@app/tokens'

import { ScrollBlurBackground } from '@/components/ui'

import { useProtectedPush, useUnreadNotificationsCount } from '@/hooks'

interface Props {
  scrollY: SharedValue<number>
}

export function HomeHeader({ scrollY }: Props) {
  const insets = useSafeAreaInsets()
  const push = useProtectedPush()
  const unreadCount = useUnreadNotificationsCount()

  return (
    <View
      style={styles.root}
      pointerEvents='box-none'
    >
      <ScrollBlurBackground scrollY={scrollY} />

      <View
        style={[
          styles.inner,
          {
            paddingTop: Math.max(insets.top, space[5]),
            paddingLeft: insets.left + space['layout-horizontal'],
            paddingRight: insets.right + space['layout-horizontal']
          }
        ]}
      >
        <Text style={styles.logo}>{APP_NAME}</Text>

        <Pressable
          hitSlop={12}
          onPress={() => push('/notifications')}
        >
          <Bell color={colors.text.primary} />
          {unreadCount > 0 && <View style={styles.badge} />}
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    overflow: 'hidden'
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space['layout-horizontal'],
    paddingBottom: space[4]
  },
  logo: {
    color: colors.text.primary,
    fontSize: fontSize['1.5xl'],
    fontWeight: fontWeight.bold,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.25)'
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    color: colors.text.secondary
  }
})
