import * as Notifications from 'expo-notifications'
import { AndroidImportance } from 'expo-notifications'
import { Platform } from 'react-native'
import { NOTIFICATION_CHANNEL } from './constants'
import type { PushOpen } from './types'

export const readNotificationPermission = () => Notifications.getPermissionsAsync()

const ensureAndroidChannel = async () => {
  if (Platform.OS !== 'android') return
  await Notifications.setNotificationChannelAsync(NOTIFICATION_CHANNEL.id, { name: NOTIFICATION_CHANNEL.name, importance: AndroidImportance.DEFAULT })
}

export const requestNotificationPermission = async () => {
  await ensureAndroidChannel()
  return Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowBadge: true, allowSound: true },
  })
}

export const readPushToken = async () => {
  try {
    await ensureAndroidChannel()
    const token = await Notifications.getExpoPushTokenAsync()
    return token.data || null
  } catch {
    return null
  }
}

export const pushPlatform = (): 'ios' | 'android' | null =>
  Platform.OS === 'ios' ? 'ios' : Platform.OS === 'android' ? 'android' : null

export const readLastPushOpen = (): PushOpen | null => {
  try {
    const response = Notifications.getLastNotificationResponse()
    if (!response) return null
    return {
      id: response.notification.request.identifier,
      data: response.notification.request.content.data,
    }
  } catch {
    return null
  }
}

export const subscribePushOpens = (onOpen: (open: PushOpen) => void) => {
  try {
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      onOpen({
        id: response.notification.request.identifier,
        data: response.notification.request.content.data,
      })
    })
    return () => {
      sub.remove()
    }
  } catch {
    return () => undefined
  }
}
