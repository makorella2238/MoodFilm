import Constants from 'expo-constants'
import * as Device from 'expo-device'
import * as Notif from 'expo-notifications'
import { AndroidImportance } from 'expo-notifications'
import type { Href } from 'expo-router'
import { Platform } from 'react-native'

Notif.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false
  })
})

export async function getPushToken() {
  if (!Device.isDevice) return null

  if (Platform.OS === 'android') {
    await Notif.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: AndroidImportance.DEFAULT
    })
  }

  const current = await Notif.getPermissionsAsync()
  const { status } = current.granted
    ? current
    : await Notif.requestPermissionsAsync()

  if (status !== 'granted') return null

  const { data } = await Notif.getExpoPushTokenAsync({
    projectId: Constants.expoConfig?.extra?.eas?.projectId
  })

  return data
}

export function getNotificationHref(
  entityType: unknown,
  entityId: unknown
): Extract<Href, string> | null {
  if (typeof entityId !== 'string') return null

  switch (entityType) {
    case 'COLLECTION':
      return `/collections/${entityId}`
    case 'TITLE':
      return `/title/${entityId}`
    default:
      return null
  }
}
