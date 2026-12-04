import * as Notifications from 'expo-notifications'
import { AndroidImportance } from 'expo-notifications'
import { Platform } from 'react-native'
import { NOTIFICATION_CHANNEL_ID } from './constants'
import type { PushOpen } from './types'

export const readNotificationPermission = () => Notifications.getPermissionsAsync()

const ensureAndroidChannel = async (channelName: string) => {
  if (Platform.OS !== 'android') return
  await Notifications.setNotificationChannelAsync(NOTIFICATION_CHANNEL_ID, { name: channelName, importance: AndroidImportance.DEFAULT })
}

export const requestNotificationPermission = async (channelName: string) => {
  await ensureAndroidChannel(channelName)
  return Notifications.requestPermissionsAsync({
    ios: { allowAlert: true, allowBadge: true, allowSound: true },
  })
}

export const readPushToken = async (channelName: string) => {
  try {
    await ensureAndroidChannel(channelName)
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
