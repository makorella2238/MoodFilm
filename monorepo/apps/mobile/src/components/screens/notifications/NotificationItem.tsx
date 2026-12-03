import { Pressable, StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, radius, space } from '@app/tokens'

import type { NotificationResponse } from '@app/api'

interface Props {
  item: NotificationResponse
  onPress: (item: NotificationResponse) => void
}

export function NotificationItem({ item, onPress }: Props) {
  return (
    <Pressable
      style={styles.root}
      onPress={() => onPress(item)}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.date}>
          {new Date(item.createdAt).toLocaleDateString()}
        </Text>
      </View>

      {!item.isRead && <View style={styles.dot} />}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    padding: space[4],
    borderRadius: radius.lg,
    backgroundColor: colors.bg.base
  },
  content: { flex: 1, gap: space[1] },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold
  },
  message: { color: colors.text['little-muted'], fontSize: fontSize.sm },
  date: { color: colors.text['little-muted'], fontSize: fontSize.xs },
  dot: {
    width: 10,
    height: 10,
    borderRadius: radius.full,
    backgroundColor: colors.status.success
  }
})
