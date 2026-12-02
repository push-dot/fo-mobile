import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Skeleton, SkeletonRows, StatusNote, Text } from '@/shared/components'
import { NOTIFICATION_EMPTY, NOTIFICATION_ERROR, NOTIFICATION_SETTINGS_LABEL, NOTIFICATION_SKELETON, NOTIFICATIONS_EMPTY_LAYOUT } from '../constants'
import { useNotificationSettingsVisible, useOpenNotificationSettings } from '../hooks'
import type { NotificationsEmptyProps } from '../types'

const NotificationsEmpty = ({ pending, error }: NotificationsEmptyProps) => {
  const settingsVisible = useNotificationSettingsVisible()
  const openNotificationSettings = useOpenNotificationSettings()
  if (pending) {
    return (
      <View>
        <View style={styles.skeleton}>
          <Skeleton width={NOTIFICATIONS_EMPTY_LAYOUT.skeletonWidth} height={NOTIFICATIONS_EMPTY_LAYOUT.skeletonHeight} />
        </View>
        <SkeletonRows {...NOTIFICATION_SKELETON} />
      </View>
    )
  }
  if (error) {
    return (
      <Text v="b2" color="t3" style={styles.error}>
        {NOTIFICATION_ERROR}
      </Text>
    )
  }
  return (
    <StatusNote
      anchored
      lines={[NOTIFICATION_EMPTY]}
      action={settingsVisible ? { label: NOTIFICATION_SETTINGS_LABEL, onPress: openNotificationSettings } : undefined}
    />
  )
}

const styles = StyleSheet.create((theme) => ({
  skeleton: { paddingHorizontal: theme.spacing[6], paddingVertical: theme.spacing[2] },
  error: { textAlign: 'center', marginTop: NOTIFICATIONS_EMPTY_LAYOUT.errorMarginTop },
}))

export default NotificationsEmpty
