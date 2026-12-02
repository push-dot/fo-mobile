import { router } from 'expo-router'
import { LegendList, type LegendListRenderItemProps } from '@legendapp/list/react-native'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import {
  NOTIFICATION_ROW_ESTIMATE,
  NOTIFICATIONS_TITLE,
  NotificationGroupHeader,
  NotificationRow,
  NotificationsEmpty,
  READ_ALL_LABEL,
  useNotificationList,
  useOpenNotification,
  useReadNotifications,
  type NotificationListRow,
} from '@/features/notifications'
import { Button, ScreenBar, textBarItem } from '@/shared/components'
import { useColors } from '@/theme'
import { useXlChrome } from '@/shared/hooks/use-xl-chrome'
import { NOTIFICATIONS_SCREEN_LAYOUT } from './constants'

const NotificationsScreen = () => {
  const c = useColors()
  const { q, rows, readAllOff } = useNotificationList()
  const read = useReadNotifications()
  const open = useOpenNotification()
  const { button } = useXlChrome()
  const readAll = () => read.mutate('all')
  const renderItem = ({ item }: LegendListRenderItemProps<NotificationListRow>) =>
    item.type === 'header' ? <NotificationGroupHeader title={item.title} first={item.first} /> : <NotificationRow n={item.n} onPress={open} />

  return (
    <View style={styles.screen}>
      <ScreenBar
        bar={{
          title: NOTIFICATIONS_TITLE,
          onBack: () => router.back(),
          pillRight: true,
          right: <Button label={READ_ALL_LABEL} variant="secondary" size="sm" glass paddingX={NOTIFICATIONS_SCREEN_LAYOUT.screenBarBarRight} style={styles.allRead(button)} disabled={readAllOff} onPress={readAll} />,
          items: [textBarItem(c, READ_ALL_LABEL, readAll, { disabled: readAllOff })],
        }}
      >
        {({ topInset }) => (
          <LegendList
            recycleItems={false}
            data={rows}
            keyExtractor={(r) => r.key}
            getItemType={(r) => r.type}
            estimatedItemSize={NOTIFICATION_ROW_ESTIMATE}
            contentInsetAdjustmentBehavior="never"
            contentContainerStyle={styles.list(topInset)}
            renderItem={renderItem}
            ListEmptyComponent={<NotificationsEmpty pending={q.isPending} error={q.isError} />}
          />
        )}
      </ScreenBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  allRead: (minHeight: number) => ({ minHeight, borderRadius: theme.radius.pill }),
  list: (paddingTop: number) => ({ flexGrow: 1, paddingTop }),
}))

export default NotificationsScreen
