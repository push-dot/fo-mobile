import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { UNREAD_PREFIX, NOTIFICATION_ROW_LAYOUT } from '../constants'
import { notificationA11y, notificationTitle, timeLabel } from '../utils'
import type { NotificationRowProps } from '../types'

const NotificationRow = ({ n, onPress }: NotificationRowProps) => {
  const unread = !n.readAt
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={notificationA11y(n, UNREAD_PREFIX, new Date())}
      onPress={() => onPress(n)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.body}>
        <View style={styles.head}>
          <Text v="c1" weight="600" color="t3" style={styles.title}>
            {notificationTitle(n)}
          </Text>
          <Text v="c2" color="t3">
            {timeLabel(n.createdAt, new Date())}
          </Text>
        </View>
        <Text v="b2" weight={unread ? '600' : '400'} color={unread ? 't1' : 't2'}>
          {n.body}
        </Text>
      </View>
      <View style={[styles.dot, unread && styles.dotUnread]} />
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: NOTIFICATION_ROW_LAYOUT.rowGap, paddingHorizontal: theme.spacing[5], paddingVertical: NOTIFICATION_ROW_LAYOUT.rowPaddingVertical },
  pressed: { backgroundColor: theme.colors.fill },
  body: { flex: 1, minWidth: 0, gap: theme.spacing[1] },
  head: { flexDirection: 'row', gap: theme.spacing[2] },
  title: { flex: 1 },
  dot: { width: NOTIFICATION_ROW_LAYOUT.dotWidth, height: NOTIFICATION_ROW_LAYOUT.dotHeight, borderRadius: theme.radius.xs, marginTop: theme.spacing[2], backgroundColor: 'transparent' },
  dotUnread: { backgroundColor: theme.colors.ac },
}))

export default NotificationRow
