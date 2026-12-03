import { router } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native'

import { colors, fontSize, fontWeight, space } from '@app/tokens'

import type { NotificationResponse } from '@app/api'
import { useMyNotifications } from '@app/api'

import { FloatingButton } from '@/components/ui'

import { NotificationItem } from '@/components/screens/notifications/NotificationItem'

import { getNotificationHref } from '@/lib/notifications.lib'

import { useNotificationActions } from '@/hooks'

export default function Notifications() {
  const { data, isPending } = useMyNotifications({ take: 50 })
  const { markRead, markAllRead } = useNotificationActions()

  const items = data?.status === 200 ? data.data.items : []
  const hasUnread = items.some(({ isRead }) => !isRead)

  const onPressItem = (item: NotificationResponse) => {
    if (!item.isRead) markRead(item.id)

    const href = getNotificationHref(item.entityType, item.entityId)
    if (href) router.push(href)
  }

  return (
    <View style={styles.root}>
      <FloatingButton
        onPress={router.back}
        side='left'
        icon={ChevronLeft}
        iconOffset={-2}
        accessibilityLabel='Go back'
      />

      <Text style={styles.title}>Notifications</Text>

      {hasUnread && (
        <Pressable onPress={markAllRead}>
          <Text style={styles.markAll}>Mark all as read</Text>
        </Pressable>
      )}

      {isPending ? (
        <ActivityIndicator style={styles.center} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <NotificationItem
              item={item}
              onPress={onPressItem}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>No notifications yet</Text>
          }
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingHorizontal: space['layout-horizontal'],
    paddingBottom: space[8]
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    textAlign: 'center',
    marginTop: space[16]
  },
  markAll: {
    color: colors.status.success,
    fontSize: fontSize.sm,
    textAlign: 'right',
    paddingHorizontal: space['layout-horizontal'],
    paddingVertical: space[3]
  },
  list: {
    gap: space[2],
    padding: space['layout-horizontal']
  },
  center: { marginTop: space[8] },
  empty: {
    color: colors.text['little-muted'],
    textAlign: 'center',
    marginTop: space[8]
  }
})
