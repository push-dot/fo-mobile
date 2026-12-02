import * as Haptics from 'expo-haptics'
import { HAPTIC_NOTIFY } from './constants'

export const hapticImpactLight = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)

export const hapticNotify = (kind: keyof typeof HAPTIC_NOTIFY) => Haptics.notificationAsync(Haptics.NotificationFeedbackType[HAPTIC_NOTIFY[kind]])
