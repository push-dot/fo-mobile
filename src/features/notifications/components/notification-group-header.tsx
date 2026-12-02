import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import type { NotificationGroupHeaderProps } from '../types'
import { NOTIFICATION_GROUP_HEADER_LAYOUT } from '../constants'

const NotificationGroupHeader = ({ title, first }: NotificationGroupHeaderProps) => (
  <Text v="c1" weight="700" color="t3" style={[styles.header, first && styles.headerFirst]}>
    {title}
  </Text>
)

const styles = StyleSheet.create((theme) => ({
  header: { paddingHorizontal: theme.spacing[6], paddingTop: NOTIFICATION_GROUP_HEADER_LAYOUT.headerPaddingTop, paddingBottom: theme.spacing[2] },
  headerFirst: { paddingTop: theme.spacing[2] },
}))

export default NotificationGroupHeader
